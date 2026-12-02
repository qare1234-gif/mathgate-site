// Information 페이지용: 네이버 블로그 RSS 2개를 빌드 직전에 가져와 최신 12개로 합친다.
// - 썸네일은 서버에서 내려받아 public/blog-thumbs/ 에 webp(16:10)로 저장 (네이버 이미지는 외부 사이트에서 직접 불러오면 깨짐)
// - 결과는 .blog-cache/blog.json. 어떤 오류가 나도 exit 0 → 빌드는 절대 실패하지 않는다.
// - 피드를 못 가져오면 지난번 성공 결과(.blog-cache, GitHub Actions 캐시로 유지)를 그대로 쓴다.
// 수동 실행: npm run fetch:blog
import { access, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

const FEEDS = ['https://rss.blog.naver.com/mathgate100.xml', 'https://rss.blog.naver.com/mathgate_2023.xml'];
const LIMIT = 12;
const ROOT = process.cwd();
const OUT_JSON = path.join(ROOT, '.blog-cache', 'blog.json');
const THUMB_DIR = path.join(ROOT, 'public', 'blog-thumbs');
const UA = 'Mozilla/5.0 (compatible; site-build)';

const log = (...a) => console.log('[fetch-blog]', ...a);

async function get(url, type = 'text') {
  const res = await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return type === 'buffer' ? Buffer.from(await res.arrayBuffer()) : res.text();
}

const decode = (s) =>
  s
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');

function tag(xml, name) {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  if (!m) return '';
  const v = m[1].trim();
  const cdata = v.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  return cdata ? cdata[1] : decode(v);
}

// 네이버 pubDate(+0900) → 한국 날짜 YYYY.MM.DD
function kstDate(d) {
  const k = new Date(d.getTime() + 9 * 3600 * 1000);
  return `${k.getUTCFullYear()}.${String(k.getUTCMonth() + 1).padStart(2, '0')}.${String(k.getUTCDate()).padStart(2, '0')}`;
}

function parseFeed(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, it]) => {
    const desc = tag(it, 'description');
    const img = desc.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] ?? null;
    const summary = decode(desc.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').replace(/\.{3,}\s*$/, '').trim();
    const link = (tag(it, 'guid') || tag(it, 'link')).replace(/\?.*$/, '');
    const date = new Date(tag(it, 'pubDate'));
    return { title: decode(tag(it, 'title')).trim(), link, summary, img, time: date.getTime(), date: kstDate(date) };
  }).filter((p) => p.title && p.link && !Number.isNaN(p.time));
}

// 큰 사이즈부터 시도: postfiles ?type=w966 → 원본 경로 ?type=w2 → RSS 원래 주소(s3, 365px 정사각)
function candidates(src) {
  const bare = src.replace(/\?.*$/, '');
  return [bare.replace('//blogthumb.pstatic.net/', '//postfiles.pstatic.net/') + '?type=w966', bare + '?type=w2', src];
}

async function saveThumb(sharp, src, id) {
  for (const url of candidates(src)) {
    try {
      const buf = await get(url, 'buffer');
      const file = `${id}.webp`;
      await sharp(buf).resize(800, 500, { fit: 'cover' }).webp({ quality: 78 }).toFile(path.join(THUMB_DIR, file));
      return `blog-thumbs/${file}`;
    } catch { /* 다음 후보 */ }
  }
  return null;
}

const exists = (f) => access(f).then(() => true, () => false);
const blogOf = (link) => link.split('/').filter(Boolean).at(-2);

async function loadPrevious() {
  try { return JSON.parse(await readFile(OUT_JSON, 'utf-8')).items ?? []; } catch { return []; }
}

async function main() {
  const previous = await loadPrevious();
  let posts = [];
  const failedBlogs = new Set();
  for (const feed of FEEDS) {
    try {
      posts.push(...parseFeed(await get(feed)));
    } catch (e) {
      log('RSS 실패:', feed, e.message);
      failedBlogs.add(feed.match(/blog\.naver\.com\/([^.]+)\.xml/)[1]);
    }
  }
  const ok = FEEDS.length - failedBlogs.size;

  // 실패한 블로그 글은 지난번 결과에서 가져와 채운다 (전부 실패하면 지난번 결과 그대로)
  const carried = previous.filter((p) => failedBlogs.has(blogOf(p.link)) && typeof p.time === 'number');
  if (failedBlogs.size && carried.length) log(`지난 결과에서 ${carried.length}개 유지`);
  const fresh = posts.map((p) => ({ ...p, id: p.link.split('/').filter(Boolean).slice(-2).join('-') }));
  const all = [...fresh, ...carried.filter((c) => !fresh.some((f) => f.link === c.link))]
    .sort((a, b) => b.time - a.time)
    .slice(0, LIMIT);

  await mkdir(THUMB_DIR, { recursive: true });
  let sharp = null;
  try { sharp = (await import('sharp')).default; } catch { log('sharp 없음 → 대체 썸네일 사용'); }

  const items = [];
  for (const p of all) {
    let thumb = p.thumb ?? null; // 지난 결과에서 온 글은 받아둔 썸네일 사용
    if (p.id) {
      const cached = `blog-thumbs/${p.id}.webp`;
      if (await exists(path.join(ROOT, 'public', cached))) thumb = cached; // 이미 받은 이미지는 다시 받지 않음
      else thumb = sharp && p.img ? await saveThumb(sharp, p.img, p.id) : null;
    }
    if (thumb && !(await exists(path.join(ROOT, 'public', thumb)))) thumb = null;
    items.push({ title: p.title, link: p.link, summary: p.summary, date: p.date, time: p.time, thumb });
  }

  // 목록에서 빠진 썸네일 정리
  const keep = new Set(items.map((i) => i.thumb && path.basename(i.thumb)));
  for (const f of await readdir(THUMB_DIR)) if (!keep.has(f)) await rm(path.join(THUMB_DIR, f), { force: true });

  await mkdir(path.dirname(OUT_JSON), { recursive: true });
  await writeFile(OUT_JSON, JSON.stringify({ fetchedAt: new Date().toISOString(), feedsOk: ok, items }, null, 2));
  log(`글 ${items.length}개 (피드 ${ok}/${FEEDS.length}), 썸네일 ${items.filter((i) => i.thumb).length}개`);
}

// 예상 못 한 오류: 기존 .blog-cache 가 있으면 그대로 두고, 없으면 페이지가 안내 화면을 보여준다
main().catch((e) => log('오류 — 기존 결과로 진행:', e.message)).finally(() => process.exit(0));

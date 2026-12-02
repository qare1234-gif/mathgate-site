// Information 페이지용: 네이버 블로그 RSS 2개를 빌드 직전에 가져와 최신 12개로 합친다.
// - 썸네일은 서버에서 내려받아 public/blog-thumbs/ 에 webp(16:10)로 저장 (네이버 이미지는 외부 사이트에서 직접 불러오면 깨짐)
// - 결과는 .blog-cache/blog.json. 어떤 오류가 나도 빈 목록을 쓰고 exit 0 → 빌드는 절대 실패하지 않는다.
// 수동 실행: npm run fetch:blog
import { mkdir, rm, writeFile } from 'node:fs/promises';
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

async function main() {
  let posts = [];
  let ok = 0;
  for (const feed of FEEDS) {
    try {
      posts.push(...parseFeed(await get(feed)));
      ok++;
    } catch (e) {
      log('RSS 실패:', feed, e.message);
    }
  }
  posts = posts.sort((a, b) => b.time - a.time).slice(0, LIMIT);

  await rm(THUMB_DIR, { recursive: true, force: true });
  await mkdir(THUMB_DIR, { recursive: true });
  let sharp = null;
  try { sharp = (await import('sharp')).default; } catch { log('sharp 없음 → 대체 썸네일 사용'); }

  const items = [];
  for (const p of posts) {
    const id = p.link.split('/').filter(Boolean).slice(-2).join('-');
    const thumb = sharp && p.img ? await saveThumb(sharp, p.img, id) : null;
    items.push({ title: p.title, link: p.link, summary: p.summary, date: p.date, thumb });
  }

  await mkdir(path.dirname(OUT_JSON), { recursive: true });
  await writeFile(OUT_JSON, JSON.stringify({ fetchedAt: new Date().toISOString(), feedsOk: ok, items }, null, 2));
  log(`글 ${items.length}개 (피드 ${ok}/${FEEDS.length}), 썸네일 ${items.filter((i) => i.thumb).length}개`);
}

main().catch(async (e) => {
  log('오류 — 빈 목록으로 진행:', e.message);
  try {
    await mkdir(path.dirname(OUT_JSON), { recursive: true });
    await writeFile(OUT_JSON, JSON.stringify({ fetchedAt: new Date().toISOString(), feedsOk: 0, items: [] }));
  } catch { /* 페이지 쪽에서도 파일이 없으면 안내 화면 */ }
}).finally(() => process.exit(0));

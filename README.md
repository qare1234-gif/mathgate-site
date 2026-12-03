# 매쓰게이트 웹사이트 (Astro + Tailwind)

## 1. 처음 한 번 준비
1. Node.js LTS 설치: https://nodejs.org
2. VS Code에서 이 폴더 열기 → 오른쪽 아래 "권장 확장 설치" 누르기 (Astro, Tailwind)
3. 터미널(Ctrl + `)에서:
   ```
   npm install
   npm run dev
   ```
4. 브라우저에서 터미널에 나온 주소(http://localhost:4321/mathgate) 열기

## 2. 내용 고치기
글은 거의 전부 `src/data/` 폴더에 있습니다. 화면에 **노란색**으로 보이는 곳이 아직 채워야 할 부분입니다.

| 파일 | 내용 |
|---|---|
| `site.ts` | 주소, 전화, 상담 시간, 카카오 채널, 메뉴 구조 |
| `classes.ts` | 초등/중등/고등 시간표·수업 방식, 수강료 |
| `director.ts` | 원장 인사말, 약력 |
| `philosophy.ts` | 교육 철학 5원칙, 칼럼 원문 |
| `reviews.ts` | 수강후기 (실제 동의받은 후기만) |

사진: `public/`에 `director.jpg`, `og.jpg`(카톡 공유 미리보기, 1200×630) 넣고, 페이지의 "원장 사진" 상자를 `<img>`로 교체.

## 3. 배포: Cloudflare Worker `mathgate` (GitHub Actions에서 빌드 → `wrangler deploy`)
저장소: `qare1234-gif/mathgate-site` (같은 계정의 `mathgate`는 별개 Next.js 프로젝트라 건드리지 않음)
`main`에 push할 때, 그리고 매일 06:07·18:07 KST에 `.github/workflows/deploy.yml`이 빌드해서 Worker `mathgate`(정적 자산만, 설정 `wrangler.jsonc`)에 올린다.
주소: `https://mathgate.<계정 서브도메인>.workers.dev`. 기존 홈페이지 주소 301 리다이렉트는 `public/_redirects` (PROJECT_STATE.md 12절).

**처음 한 번 설정**
1. Worker `mathgate`는 Cloudflare에 이미 만들어 둠 (이름이 `wrangler.jsonc`의 `name`과 같아야 함)
2. API 토큰: Cloudflare 프로필 → API Tokens → Create Token → **Edit Cloudflare Workers** 템플릿 → Account Resources를 이 계정 하나로, Zone Resources는 All zones from this account → 토큰 복사
3. Workers & Pages 화면의 **Account ID** 복사
4. GitHub 저장소 Settings → Secrets and variables → Actions → New repository secret 두 개: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`
5. Actions → Deploy to Cloudflare Workers → Run workflow → 초록색 확인 → workers.dev 주소에서 확인
   - 옛 주소 301 확인: `bash scripts/check-redirects.sh https://mathgate.<계정>.workers.dev`
6. 예전 GitHub Pages는 Settings → Pages에서 끄기 (더 이상 갱신되지 않음)

## 3-1. 하루 2회 자동 재빌드 (Cloudflare Cron → GitHub Actions)
GitHub 자체 예약 실행이 돌지 않아(2026-12-03), Worker `mathgate`의 Cron Trigger(매일 06:07·18:07 KST, `wrangler.jsonc`)가
`worker/index.js`에서 GitHub Actions `deploy.yml`을 실행시킨다. 카드·유료 플랜 필요 없음.

**처음 한 번 설정 — GitHub 토큰**
1. GitHub 오른쪽 위 프로필 → Settings → 왼쪽 맨 아래 **Developer settings** → Personal access tokens → **Fine-grained tokens** → Generate new token
2. Token name: `mathgate-rebuild` / Expiration: 가능한 가장 긴 기간 (만료되면 다시 발급해 4번 반복)
3. Repository access: **Only select repositories** → `qare1234-gif/mathgate-site`
4. Permissions → Repository permissions → **Actions: Read and write** (Metadata: Read-only는 자동) → Generate token → 토큰 복사
5. Cloudflare 대시보드 → Workers & Pages → `mathgate` → Settings → **Variables and Secrets** → Add → Type: **Secret**, Name: `GITHUB_TOKEN`, Value: 복사한 토큰 → Deploy
6. 확인: 예약 시간 후 GitHub Actions 목록에 이벤트 `workflow_dispatch` 실행이 생기면 정상. Cloudflare `mathgate` → Logs에 `[rebuild] 요청 성공`

## 4. mathgate.co.kr 도메인 연결 (확인 끝난 뒤)
`astro.config.mjs`는 이미 `SITE = 'https://mathgate.co.kr'`, `BASE = '/'`로 되어 있다.
1. Cloudflare → Add a site → `mathgate.co.kr` (Free) → 안내받은 네임서버 2개로 도메인 등록 업체의 네임서버 교체 (Worker에 도메인을 붙이려면 도메인이 Cloudflare에 있어야 함)
2. Worker `mathgate` → Settings → Domains & Routes → Add → Custom domain → `mathgate.co.kr` (원하면 `www.mathgate.co.kr`도)
3. 기존 Creatorlink 연결은 새 사이트 확인 후 해제
4. 네이버 서치어드바이저·구글 서치 콘솔에 `https://mathgate.co.kr/sitemap-index.xml` 제출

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

## 3. 배포: Cloudflare Pages (GitHub Actions에서 빌드 → 직접 업로드)
저장소: `qare1234-gif/mathgate-site` (같은 계정의 `mathgate`는 별개 Next.js 프로젝트라 건드리지 않음)
`main`에 push할 때, 그리고 매일 06:00 KST에 `.github/workflows/deploy.yml`이 빌드해서 Cloudflare Pages 프로젝트 `mathgate`에 올린다.
기존 홈페이지 주소 301 리다이렉트는 `public/_redirects` (PROJECT_STATE.md 12절).

**처음 한 번 설정**
1. Cloudflare 가입 → Workers & Pages → Create → Pages → **Upload assets(직접 업로드)** → 프로젝트 이름 `mathgate` → 아무 파일이나 한 번 올려 프로젝트 생성 (이후 배포는 Actions가 함)
2. Cloudflare 프로필 → API Tokens → Create Token → Custom token → 권한 **Account / Cloudflare Pages / Edit** → 토큰 복사
3. Workers & Pages 화면의 **Account ID** 복사
4. GitHub 저장소 Settings → Secrets and variables → Actions → New repository secret 두 개: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`
5. Actions → Deploy to Cloudflare Pages → Run workflow → 초록색 확인 → 프로젝트 화면에 나오는 `https://<…>.pages.dev` 주소에서 확인
   - `mathgate.pages.dev`는 이미 다른 사람의 사이트라, 실제 주소는 `mathgate-xxxx.pages.dev`처럼 붙는다 (배포 설정의 프로젝트 이름 `mathgate`는 그대로)
   - 옛 주소 301 확인: `bash scripts/check-redirects.sh https://<…>.pages.dev`
6. 예전 GitHub Pages는 Settings → Pages에서 끄기 (더 이상 갱신되지 않음)

## 4. mathgate.co.kr 도메인 연결 (확인 끝난 뒤)
`astro.config.mjs`는 이미 `SITE = 'https://mathgate.co.kr'`, `BASE = '/'`로 되어 있다.
1. Cloudflare → Add a site → `mathgate.co.kr` (Free) → 안내받은 네임서버 2개로 도메인 등록 업체의 네임서버 교체 (루트 도메인을 Pages에 붙이려면 Cloudflare 네임서버 필요)
2. Pages 프로젝트 `mathgate` → Custom domains → `mathgate.co.kr` 추가 (원하면 `www.mathgate.co.kr`도)
3. 기존 Creatorlink 연결은 새 사이트 확인 후 해제
4. 네이버 서치어드바이저·구글 서치 콘솔에 `https://mathgate.co.kr/sitemap-index.xml` 제출

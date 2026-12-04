# PROJECT_STATE — 매쓰게이트 사이트 디자인 규칙

기준 문서: `files (1)/DESIGN_BRIEF.md` (2026-11-04 개정판) (원본 자료 `logo/`, `photos/`, `reference/`).
스택: Astro 5 + Tailwind 4. Tailwind 4라 `tailwind.config` 대신 `src/styles/global.css`의 `@theme`에 토큰이 있다.

## 1. 컬러 토큰 (`src/styles/global.css`)

| 토큰 | 값 | 쓰임 |
|---|---|---|
| `brand-950` | `#100C3D` | 히어로·푸터·어두운 섹션 배경 |
| `brand-900` | `#1B1464` | 로고 워드마크 원색. 밝은 배경 위 제목, 주 버튼 |
| `brand-700` | `#35307E` | 어두운 면 위 보조 면 (드롭다운 호버 등) |
| `brand-500` | `#5E5A99` | 밝은 배경 위 보조 텍스트 |
| `lilac-300` | `#BC9CD5` | 어두운 배경 위 1px 라인·육각 모티프·작은 라벨 |
| `lilac-600` | `#6B4BA8` | 밝은 배경 위 포인트 (번호·라벨·밑줄) |
| `paper` | `#F5F4F0` | 밝은 배경 (순백 대신) |
| `line` | `#E3E1EA` | 밝은 면 구분선 |
| `ink` | `#17162B` | 본문 텍스트 (보조 본문은 `text-ink/75`) |
| `panel-lilac` | `#EEEBF4` | `photos/system/` 이미지를 올리는 면 (대부분의 자료 이미지 배경) |
| `panel-slate` | `#DEE3EE` | `system/school-exam-materials.png`를 올리는 면 |
| `panel-flow` | `#F0EEFC` | `system/full-learning-flow.jpg`를 올리는 면 |
| `white` | `#FFFFFF` | `ai-diagnosis-data`, `teacher-realtime-ui`, `data-visualization-cards`를 올리는 면 (이미지 배경이 흰색) |

- 자료 이미지 면은 이미지 배경과 같은 색이라 경계가 안 보인다. 브리프는 `#F0EDFD`로 적었지만 실제 픽셀 값에 맞췄다. 이미지 위 그림자·둥근 모서리 금지.

- lilac은 면을 칠하지 않는다. 라인·숫자·작은 라벨에만, 화면 면적 3% 이하.
- 로고 안의 연두(#A6D827)·주황·빨강(#EC1E24)은 로고 안에만 있다. UI 색으로 쓰지 않는다.
- 섹션 배경은 `brand-950` ↔ `paper` 교차. 어두운 면의 구분선은 `lilac-300/25~40`.

## 2. 폰트

- 영문·숫자 디스플레이: **Oswald 500** (`@fontsource/oswald`). `font-display` 또는 `.display-label`(대문자 + `tracking 0.08em`)
  - 섹션 번호 `01 — ABOUT`(`Kicker.astro`), 단계 번호, 전화번호. **정답률 수치(65/80/85/95%)는 쓰지 않는다** (개정 브리프)
- 한글 제목: Pretendard 600~700, 자간 `-0.02em`. **800·900 금지** (`font-extrabold`, `font-black` 쓰지 않음). 히어로 제목 데스크톱 `text-5xl`
- 본문: Pretendard 400, 행간 1.75 (`body`)

## 3. 로고 (`public/images/mathgate/logo/`)

- 헤더: `mathgate-logo-notag.svg`(paper 배경, 남색 워드마크), 높이 데스크톱 40px(`lg:h-10`) / 모바일 28px(`h-7`)
- 어두운 배경 위: `mathgate-logo-reverse-notag.svg`
- 푸터: `mathgate-logo-reverse.svg` ("수학의 시작" 태그라인 포함)
- 파비콘 (2026-12-04): `mathgate-symbol.svg`를 흰 바탕 정사각형에 넣어 생성 — `/favicon.ico`(16·32·48 PNG 내장), `/favicon-32x32.png`, `/favicon-192x192.png`, `/apple-touch-icon.png`(180, 여백 12%). `Base.astro`에서 ico·png·svg·apple-touch-icon 모두 연결. 투명 배경은 어두운 화면에서 머리 부분(남색)이 사라져 흰 바탕 사용. `public/favicon.svg`는 이전 파일이라 쓰지 않음
- 다시 그리거나 폰트로 재현하지 않는다.

## 4. 육각 모티프 규칙

로고의 육각형(꼭짓점이 위)과 120° 사선이 **유일한** 장식 언어다. 모두 평면 1px 라인, 발광·네온 없음.

| 용도 | 구현 |
|---|---|
| 사진 한 모서리 사선 컷 (60°) | `.hex-cut`(큰 사진), `.hex-cut-sm`(작은 사진). 오른쪽 아래 모서리 |
| 섹션 구분선 끝 작은 육각형 1개 | `Rule.astro` (`dark` 속성으로 어두운 면용) |
| 어두운 섹션 한구석 큰 육각 외곽선 1개 | `Hex.astro` + `text-lilac-300 opacity-15`, 섹션당 최대 1개 |
| 타임라인 마디 | `Hex.astro` 작은 크기, 배경색으로 채워 선 위에 올림 |
| 히어로 기하 구성 | `HeroGeometry.astro`: 큰 육각형 + 작은 육각형 + 겹치는 삼각형 2개 + 60° 사선, lilac-300 1px, 선마다 opacity 20~40%. 모바일은 제목 뒤 배경으로 opacity 50% |

## 5. 레이아웃 · 모션

- 콘텐츠 최대 폭 `max-w-[1200px]`. 사진은 원본 가로 1440px이라 풀블리드 금지.
- 비대칭 2단(`5fr_7fr`, `4fr_8fr` 등) 에디토리얼, 넓은 여백, 1px 구분선 목록. 카드 나열 대신 선으로 나눈다.
- 버튼은 각진 모서리(`rounded` 없음).
- 헤더: paper 배경 + 하단 1px line, 메뉴 brand-900, "상담 신청"은 brand-900 배경 + paper 텍스트. 스크롤 시에도 동일(sticky).
- 모바일: 2단 → 1단, 타임라인은 세로.
- 모션: 첫 화면 `.rise`, 스크롤 진입 `data-reveal`(opacity + 8px, 0.6s). 호버는 색 전환·밑줄만.
  `prefers-reduced-motion`이면 모두 끔. JS가 꺼져 있으면 숨기지 않는다(`html.js`일 때만 적용).

## 6. 금지 요소 ("AI 티")

- 모눈종이 배경, 손글씨 폰트 메모, 형광펜·붓터치 밑줄 (이전 디자인의 `graph-paper`, `margin-note`, `pen-stroke`, `redpen`은 모두 삭제됨)
- 그라디언트, glassmorphism, 큰 그림자, `rounded-xl` 이상의 둥근 모서리
- 발광·네온·패럴랙스·카운트업 애니메이션
- 이모지·아이콘 남발, "작은 라벨 + 큰 제목 + 카드 3개" 구조의 반복
- 일러스트·AI 생성 이미지·스톡 사진. 이미지는 `public/images/mathgate/photos/`의 실제 사진만, 컬러 필터 없이
- 브리프·학원 자료에 없는 수치·실적·후기를 지어내는 것

## 7. 메뉴 · 페이지 구성 (CHANGES_v2 반영, 2026-12-02)

**메인메뉴** (`src/data/site.ts`의 `nav`) — 서브메뉴는 별도 서브페이지 방식
```
[로고]   학원 소개 ▾   관리 시스템   Information   수강후기   [펜][펜][핀]   [상담 신청]
         ├ 인사말 · 원장 약력   /about
         ├ 교육 철학            /about/philosophy
         ├ 오시는 길            /contact/#location
         ├ 상담 안내            /contact/ (상담 신청 페이지 맨 위)
         └ 수강료              /#courses (메인 학년별 과정·수강료 섹션, 2026-12-03 원장님 요청으로 추가)
         관리 시스템 /system · Information /Information (기존 홈페이지와 같은 주소, 대문자 I) · 수강후기 /reviews
```
- '수업 안내' 메뉴와 `/classes/*` 페이지(초·중·고·수강료)는 삭제. 단계별 학습·학년별 과정·내신·수능 섹션은 메인에 있음
- 바로가기 아이콘(`Shortcuts.astro`): 블로그 2(펜) · 네이버 플레이스(핀), 인라인 SVG 20px, brand-900 → 호버 lilac-600, 새 창. 호버 툴팁·aria-label은 블로그 제목(RSS 채널 제목). 모바일은 햄버거 메뉴 하단 한 줄
- 메인: 히어로 → 01 About(다섯 가지 원칙) → 02 Identity & Faculty(전담 강사진 + 로비·강의실 사진) → 03 Filtering System(4단계) + 학년별 과정·수강료(→ 상담 안내) → 내신·수능 대비 → 04 System(`SystemStory.astro`, 365 Communication 포함) → 05 Reviews(후기 9편 이름·합격 대학) → 상담 띠
- 하위 페이지: 상단 `PageHead.astro`(950), 본문 paper, 하단 `CallBand.astro`
- **상담 신청** (`/contact/`, `contact.astro`, 2026-12-04 개편 — 원장님 원고): 모든 [상담 신청] 버튼과 서브메뉴 '상담 안내' → 맨 위, '오시는 길' → `#location`. 구성: 제목 → 인사 문단(입학 테스트 합격제 안내) → 신청 방법 카드(네이버 플레이스 예약 `naverBooking` 새 창 / 카카오톡 채널 — `site.kakao` 있을 때만 / 전화 예약 tel: + 상담 시간, 2칸↔3칸 자동) → 매쓰게이트 입학 절차 STEP 01~04 + 맺음말 → 방문 및 시험 응시 유의사항 4항목(1px 구분선) → 오시는 길 2단(왼쪽 운영시간·주소·대중교통·SNS / 오른쪽 구글 지도 sticky, 클릭 시 네이버 플레이스). 문자 상담 카드는 개편으로 삭제(`site.sms` 값은 보관). 예전 `/about/consult` → `/contact/`, `/about/location` → `/contact/#location` 301

## 8. 오시는 길 — 지도 (2026-12-03 구글 embed로 변경)

- **네이버 지도 JS API는 쓰지 않음** (스크립트·인증 실패 처리·주소 카드 대체 로직 모두 삭제). 네이버 클라우드 Maps 키 `qvd3xyb9nf`는 사이트에서 더 이상 사용하지 않음
- 지도 표시: 구글 지도 embed iframe(API 키 없음) — `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s37.7341681,126.7304958!6i17!3m1!1sko!5m1!1sko` (zoom 17, 한국어)
- 좌표 `37.7341681, 126.7304958`: '경기도 파주시 해올2길 2'를 네이버 Geocoder로 조회한 값 (`contact.astro`의 `COORDS`)
- 지도 위 투명 링크(`<a>` absolute inset-0)가 지도를 덮음 → 어디를 눌러도 네이버 지도(`site.ts`의 `naverPlace`) 새 창. 마우스를 올리거나 키보드로 포커스하면 아래쪽에 "네이버 지도에서 길찾기 ↗" 표시. 지도 iframe 자체는 조작 불가(의도)
- `naverPlace` = 플레이스 고유 주소 `https://map.naver.com/p/entry/place/1271792870` (2026-12-04 교체, 검색 목록이 아니라 학원 페이지로 바로 열림)
- 지도 아래 '매쓰게이트 수학전문학원 · 태산W타워 7층' 카드와 '네이버 지도에서 보기' 링크 유지

## 9. Information — 블로그 RSS 카드

- `scripts/fetch-blog.mjs`가 `npm run build` 직전에 실행 (`npm run fetch:blog`로 단독 실행)
  - RSS: `rss.blog.naver.com/mathgate100.xml`, `rss.blog.naver.com/mathgate_2023.xml` → 섞어서 최신 12개
  - 썸네일: description의 첫 이미지를 `postfiles.pstatic.net …?type=w966` → `?type=w2` → 원래 `s3`(365px) 순으로 내려받아 sharp로 800×500 webp → `public/blog-thumbs/`. 없거나 실패하면 paper + `mathgate-symbol.svg` 대체
  - 결과 `.blog-cache/blog.json`. 피드 실패 시 지난 결과 유지(한쪽만 실패하면 그 블로그 글만 지난 결과에서). 어떤 경우에도 exit 0
  - `.blog-cache/`, `public/blog-thumbs/`는 git 제외
- 데이터가 전혀 없으면 "블로그 글을 지금 불러올 수 없습니다" + 블로그 더보기 버튼 2개
- 자동 재빌드(2026-12-03 변경): **Cloudflare Worker `mathgate`의 Cron Trigger**(`wrangler.jsonc` `triggers.crons`: `7 21 * * *`, `7 9 * * *` UTC = 매일 06:07·18:07 KST)가 `worker/index.js`의 `scheduled`에서 GitHub API `POST /repos/qare1234-gif/mathgate-site/actions/workflows/deploy.yml/dispatches`(ref main)를 호출 → 이벤트 `workflow_dispatch`로 빌드·배포. Cloudflare 비밀값 `GITHUB_TOKEN`(fine-grained, 이 저장소만, Actions: Read and write) 필요 — README 3-1절. 결과는 Cloudflare Logs `[rebuild] 요청 성공/실패`
  - 동작 확인: 2026-12-03 22:35 KST 시험 예약 → GitHub 실행 #47117322924 (event `workflow_dispatch`, 22:35:35 시작 → 22:36:49 성공). 첫 시험(배포 4분 뒤 22:09)은 Cloudflare 예약 반영 대기(최대 약 15분)로 실행 안 됨 → 예약을 바꾼 직후에는 15분 이상 여유를 둘 것
  - 이유: GitHub 자체 schedule(`deploy.yml`의 cron 06:07·18:07)이 12-03 06:00·18:07 두 번 연속 시작되지 않음(설정·계정 정상). GitHub schedule은 예비로 그대로 둠(둘 다 돌면 concurrency로 차례대로 실행)
  - `actions/cache`로 `.blog-cache`·`public/blog-thumbs`를 실행 사이에 유지 (key `blog-<run_id>`, restore `blog-`)
  - Worker에 스크립트가 생겼지만 정적 파일은 스크립트를 거치지 않고, 없는 주소만 `env.ASSETS.fetch`로 넘김 → _redirects 301·404.html 동작 동일(wrangler dev로 확인)
  - 저장소 활동이 60일 없으면 GitHub가 예약 실행을 멈춤 → 안내 메일에서 다시 켜기
  - 즉시 갱신: Actions → Deploy to Cloudflare Workers → Run workflow

## 10. 기존 홈페이지에서 옮긴 내용 (mathgate.co.kr, 2026-12-02)

- 인사말·원장 약력 (`src/data/director.ts`) ← `/학원인사` '소개'와 '매쓰게이트 원장 약력'
- 교육 철학 (`src/data/philosophy.ts`) ← `/학원인사` 하단 글 "수학을 쉽게 잘 할 수 있으려면," (기존 사이트에 별도 교육 철학 메뉴 없음)
- 수강후기 9편 + 원장님 글 (`src/data/reviews.ts`) ← `/수강후기`
- 원문 그대로. 고친 것: "안녕하세요.초·중·고" 띄어쓰기, 이○한 후기의 문장 중간 줄바꿈 1곳("트라우마에 / 대해서"), 후기 본문 속 학생 이름 가림("규한아" → "○한아")
- 원장 사진은 넣지 않기로 함 (인사말 페이지에 사진 자리 없음)
- 이전 리디자인 때 원문을 줄여 다시 쓴 인사말·칼럼, 교육 철학 '다섯 가지 원칙' 요약 카드는 원문으로 교체하며 삭제

## 12. 기존 홈페이지 주소 → 새 주소

기존 주소 목록은 mathgate.co.kr의 sitemap(`/user-sitemap`)과 메뉴에서 확인 (2026-12-02, 9개 모두 200 응답).
설정 위치: `public/_redirects` (Cloudflare Worker 정적 자산, **301**. 빌드 시 `dist/_redirects`로 복사, 파일 자체는 공개되지 않음). 한글 경로는 퍼센트 인코딩 형태로 적음(Cloudflare가 원문 한글을 인코딩 형태로 바꿔 중복 처리 — wrangler로 확인). 끝 슬래시 유무 두 줄씩.
확인 스크립트: `bash scripts/check-redirects.sh <사이트 주소>` (기존 8개 + 합쳐진 2개 주소의 상태·Location을 표로 출력). `wrangler dev`(wrangler.jsonc)로 로컬 확인: 규칙 19개 파싱, 10개 모두 301, `/_redirects` 404(비공개), 없는 주소 404 → 메인 이동.

| 기존 주소 (mathgate.co.kr) | 새 주소 | 방식 |
|---|---|---|
| `/` | `/` | 같은 주소 |
| `/학원인사` | `/about/` (인사말·원장 약력) | 301 |
| `/초등부` | `/#courses` (메인 학년별 과정) | 301 |
| `/중등부` | `/#courses` | 301 |
| `/고등부` | `/#courses` | 301 |
| `/Information` | `/Information/` | 301 (새 페이지 경로를 대문자 I로 맞춤, 끝 슬래시만 붙임 — 기본 307을 301로 고정) |
| `/수강후기` | `/reviews/` | 301 |
| `/상담-및-위치` | `/contact/` (상담 신청 — 상담·오시는 길 통합) | 301 |
| `/INTRO` | `/` | 301 (그 외 주소) |
| 그 밖의 모든 주소 | `/` | `404.astro`가 즉시 메인으로 이동 |
| (새 사이트) `/about/location` | `/contact/#location` | 301 (페이지 합침) |
| (새 사이트) `/about/consult` | `/contact/` | 301 (페이지 합침) |

- 목록에 없는 주소는 정적 사이트 특성상 404 응답 후 `404.html`이 즉시 메인으로 보낸다 (`/* / 301` 같은 전체 규칙은 Cloudflare에서 실제 페이지에도 적용되므로 쓰지 않음).
- 이전 후 네이버 서치어드바이저·구글 서치 콘솔에서 새 sitemap(`/sitemap-index.xml`) 제출

## 13. 공유 미리보기 (카카오톡 등, og 태그)

- 모든 페이지(`Base.astro`): `og:title`(페이지명 | 매쓰게이트 수학전문학원, 메인은 "매쓰게이트 수학전문학원 | 파주 운정 초·중·고 수학"), `og:description`(페이지별), `og:url`, `og:image`(+ secure_url, type, 1200×630, alt), `og:site_name`, `og:locale`
- 이미지: `public/og.jpg` 1200×630 (남색 배경 + 로고 + "수학 실력은 속도가 아니라 완성도가 중요합니다.")
- 주소: canonical·sitemap은 항상 `SITE`(https://mathgate.co.kr). `og:url`·`og:image`는 빌드 환경변수 `SHARE_URL`이 있으면 그 주소, 없으면 `SITE`
  - 도메인 연결 전: GitHub 저장소 Variables에 `SHARE_URL` = workers.dev 주소 → 미리보기 이미지가 workers.dev의 og.jpg를 가리킴 (mathgate.co.kr/og.jpg는 옛 사이트라 404, 2026-12-02 확인)
  - 도메인 연결 후: Variable `SHARE_URL` 삭제 → 다시 mathgate.co.kr
- 카카오톡은 한 번 읽은 미리보기를 캐시한다. 고친 뒤에도 비어 보이면 카카오 developers의 **공유 디버거**(도구 → 공유 디버거)에서 주소를 넣고 캐시 초기화

## 14. 검색 설명 · robots · sitemap (2026-12-03, 도메인 연결 후)

| 페이지 | meta description (= og:description) |
|---|---|
| 메인 | 파주 운정 해오름마을 초·중·고 수학전문학원 매쓰게이트. 한 반 최대 6명, 학년별 전담 강사, 매월 학습 진단 리포트로 관리합니다. 상담 031-941-7877 (`site.description`) |
| 인사말·원장 약력 | 매쓰게이트 원장 인사말과 약력. 대치동 미래학원 입시전략실장, 압구정 연세학원 원장 등을 거쳐 2023년 파주 운정 해오름마을에 문을 열었습니다. |
| 교육 철학 | 수학을 쉽게 잘 할 수 있으려면. 매쓰게이트 수학전문학원의 교육 철학입니다. |
| 관리 시스템 | AI 진단, 실시간 학습 확인, 다각도 데이터 시각화, 365일 학습 커뮤니케이션. 매쓰게이트의 학습 관리 방식입니다. |
| Information | 파주 운정 매쓰게이트 수학전문학원 네이버 블로그의 최근 글. 학년별 수학 공부법과 학습 정보를 모았습니다. |
| 수강후기 | 매쓰게이트 원장님에게 배운 제자들의 수강후기. 서울대·연세대·고려대 등에 합격한 학생들이 직접 쓴 이야기입니다. |
| 상담 신청 | 매쓰게이트 입학 테스트 예약과 상담 신청. 네이버 예약 또는 전화 031-941-7877. 입학 절차, 응시 유의사항, 오시는 길 안내. |
| 404 | `noindex` (검색 제외, canonical 없음) |

- `public/robots.txt`: `User-agent: *` / `Allow: /` / `Sitemap: https://mathgate.co.kr/sitemap-index.xml`. Cloudflare가 자동으로 붙이는 content-signal 주석은 그 위에 함께 나옴
- sitemap: `https://mathgate.co.kr/sitemap-index.xml` → `sitemap-0.xml`, 7개 페이지 모두 mathgate.co.kr 기준 (404·리다이렉트 제외)
- `www.mathgate.co.kr`도 같은 사이트가 200으로 열림. canonical이 mathgate.co.kr이라 검색에는 문제없음. 한 주소로 모으려면 Cloudflare 대시보드 Rules → Redirect Rules에서 www → mathgate.co.kr 301

## 11. `[원장님 확인 필요]` 목록

**CHANGES_v2에서 생긴 것**
- [ ] 평일 전화상담 시간: 원고의 "오전 12:00 ~ 10:00"을 오타로 보고 "오후 12:00 ~ 10:00"으로 표기함 (`site.ts`의 `phoneHours`)
- [x] 수강료·교습시간 확정 (2026-12-03 원장님 표): 초등 3·4학년 240,000원·총 1,419분 / 5·6학년 270,000원·총 1,548분 / 중등 320,000원·총 1,677분 / 고등 370,000원·총 1,677분 (모두 1개월). 메인 학년별 과정에 표시, 섹션 하단·푸터에 "파주교육지원청 등록 제1868호"
- [x] 네이버 플레이스 링크: 고유 주소 `https://map.naver.com/p/entry/place/1271792870`로 교체 (2026-12-04). 네이버 예약 '입학테스트 예약' `https://m.booking.naver.com/booking/6/bizes/1773269/items/8196915` (`site.ts`의 `naverBooking`)
- [ ] 지도 좌표: mathgate.co.kr 이전 후 콘솔 값으로 고정 (8절)
- [ ] 기존 홈페이지에서 이전하지 못한 항목: 기존 사이트의 초등부·중등부·고등부·상담 및 위치 페이지는 CHANGES_v2 범위 밖이라 옮기지 않음

**이전부터 남아 있던 것**
- [ ] `daily-check-phone.png`: 원본 위·오른쪽이 흰색, 왼쪽·아래가 연보라라 어떤 면 위에서도 흰 사각형이 보임. 배경을 한 색으로 다시 잘라 받으면 깔끔해짐
- [ ] AI 진단 설명(교재채점 데이터 등 3항목의 부제, "매쓰홀릭 문항 / 개념 DB 연동")과 학습 플로우 설명 둘째 문장은 이미지 속 문구를 옮긴 것. 표현 확인
- [ ] 관리 시스템 "한 달 주기"의 "주 3회 중 2회 판서 강의"는 고등부 기준 문구. 초·중등에도 맞는지 확인
- [ ] KMA 공지 배너(`kma-2026-banner.jpg`): 시험일 2026-06-20이 지나 넣지 않음. 다음 회차 배너가 있으면 작은 공지 띠로 추가
- [ ] 카카오톡 채널 주소 (`site.ts`의 `kakao`). 넣으면 상담 신청 페이지에 카카오톡 카드가 생겨 3칸이 됨 (지금은 카드 숨김, 2칸)
- [ ] 관리 시스템: 출결 알림·숙제 관리·보강 정책 등 추가할 관리 항목 (`system.astro` 주석)

**배포**
- [ ] Cloudflare Worker 전환 (2026-12-02 결정. Netlify 무료 플랜은 운영 배포 15크레딧/회 · 월 300크레딧 → 월 20회라 매일 재빌드 불가. Cloudflare에서 Pages 대신 Worker `mathgate`로 생성됨)
  - 빌드는 GitHub Actions(`deploy.yml`: push + 매일 06:07·18:07 KST + 수동), 배포는 `cloudflare/wrangler-action@v4`의 `wrangler deploy` (`wrangler.jsonc`: 정적 자산 `./dist`, `not_found_handling: 404-page`, `html_handling: auto-trailing-slash`)
  - 필요한 설정: GitHub Secrets `CLOUDFLARE_API_TOKEN`(Edit Cloudflare Workers 템플릿), `CLOUDFLARE_ACCOUNT_ID` — README 3절
  - `astro.config.mjs`는 이미 `SITE = 'https://mathgate.co.kr'`, `BASE = '/'`
- [ ] mathgate.co.kr 연결: Cloudflare에 사이트 추가 → 네임서버 교체(루트 도메인은 Cloudflare 네임서버 필수) → Worker Settings → Domains & Routes → Custom domain — README 4절
- [ ] 예전 GitHub Pages(`qare1234-gif.github.io/mathgate-site`) 끄기
- [x] `public/og.jpg` 공유 미리보기 이미지 (1200×630, 남색 배경 + 로고 + 대표 문구)

// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// ─────────────────────────────────────────────
// 배포 주소 설정 (README의 "배포" 항목 참고)
//  1) GitHub Pages 기본 주소로 먼저 확인할 때:
//       SITE = 'https://<깃허브아이디>.github.io', BASE = '/<저장소이름>'
//  2) mathgate.co.kr 도메인을 연결한 뒤:
//       SITE = 'https://mathgate.co.kr', BASE = '/'
// ─────────────────────────────────────────────
const SITE = 'https://qare1234-gif.github.io';
const BASE = '/mathgate-site';
// 리다이렉트 도착 주소에 base를 붙인다 (BASE = '/'로 바꾸면 그대로 '/about' 등이 됨)
const to = (path) => `${BASE.replace(/\/$/, '')}${path}`;

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  // 기존 홈페이지(mathgate.co.kr) 주소 → 새 주소 (PROJECT_STATE.md 12절).
  // GitHub Pages는 서버 301을 지원하지 않아, 빌드 시 즉시 이동하는 HTML(meta refresh + canonical)이 생성된다.
  // /Information 은 새 페이지와 주소가 같아 리다이렉트 불필요. 목록에 없는 주소는 404.astro가 메인으로 보낸다.
  redirects: {
    '/학원인사': to('/about/'),
    '/초등부': to('/#courses'),
    '/중등부': to('/#courses'),
    '/고등부': to('/#courses'),
    '/수강후기': to('/reviews/'),
    '/상담-및-위치': to('/about/location/'),
    '/INTRO': to('/'),
  },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});

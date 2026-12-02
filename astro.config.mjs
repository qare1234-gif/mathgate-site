// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// ─────────────────────────────────────────────
// 배포: Cloudflare Worker `mathgate` (wrangler.jsonc, README "배포" 참고). 사이트는 도메인 루트에서 서비스된다.
// 기존 홈페이지 주소 → 새 주소 301 리다이렉트는 public/_redirects (PROJECT_STATE.md 12절).
// ─────────────────────────────────────────────
const SITE = 'https://mathgate.co.kr';
const BASE = '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});

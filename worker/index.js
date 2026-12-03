// Cloudflare Worker "mathgate"
// - fetch: 사이트는 정적 자산(./dist)을 그대로 서비스한다. 정적 파일 요청은 이 코드를 거치지 않고,
//   파일이 없는 주소만 여기로 와서 ASSETS로 넘긴다(_redirects 301, 404.html 처리 포함).
// - scheduled: 매일 06:07·18:07 KST(wrangler.jsonc의 triggers.crons, UTC 기준)에
//   GitHub Actions 'Deploy to Cloudflare Workers'를 실행시켜 Information(블로그 카드)을 다시 빌드한다.
//   GitHub 자체 예약 실행(schedule)이 2026-12-03에 두 번 연속 돌지 않아 Cloudflare 쪽에서 호출하도록 함.
//   필요한 비밀값: GITHUB_TOKEN (Cloudflare 대시보드 → Worker mathgate → Settings → Variables and Secrets, README 참고)

const REPO = 'qare1234-gif/mathgate-site';
const WORKFLOW = 'deploy.yml';

export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },

  async scheduled(controller, env, ctx) {
    ctx.waitUntil(triggerRebuild(env, controller.cron));
  },
};

async function triggerRebuild(env, cron) {
  if (!env.GITHUB_TOKEN) {
    console.error('[rebuild] GITHUB_TOKEN 비밀값이 없어 재빌드를 요청하지 못함');
    return;
  }
  const res = await fetch(`https://api.github.com/repos/${REPO}/actions/workflows/${WORKFLOW}/dispatches`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'mathgate-rebuild-cron',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ ref: 'main' }),
  });
  // 성공하면 204. 401/403이면 토큰 권한 또는 만료, 404면 저장소·워크플로 이름 확인
  if (res.status === 204) console.log(`[rebuild] 요청 성공 (cron ${cron})`);
  else console.error(`[rebuild] 요청 실패 ${res.status} (cron ${cron}): ${(await res.text()).slice(0, 300)}`);
}

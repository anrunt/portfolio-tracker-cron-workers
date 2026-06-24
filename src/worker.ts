const INTRADAY_CRON = "*/15 * * * *";
const DAILY_CRON = "5 21 * * *";

export default {
  async scheduled(controller, env, _ctx) {
    let path: string;

    switch (controller.cron) {
      case INTRADAY_CRON:
        path = "/api/cron/intraday";
        break;

      case DAILY_CRON:
        path = "/api/cron/daily";
        break;

      default:
        throw new Error(`Unknown cron schedule: ${controller.cron}`);
    }

    const url = new URL(path, env.APP_URL);

    const response = await fetch(url.toString(), {
      method: "GET",
      headers: {
        Authorization: `Bearer ${env.CRON_SECRET}`,
        "Cache-Control": "no-store"
      }
    });

    const body = await response.text();

    if (!response.ok) {
      throw new Error(
        `Cron request failed: ${url.toString()} ${response.status} ${body}`
      );
    }

    console.log(`Cron ${controller.cron} OK: ${body}`);
  }
} satisfies ExportedHandler<Env>;

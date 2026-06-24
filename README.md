# Portfolio Tracker Cron Workers

Cloudflare Worker uruchamiany z harmonogramu cron, który wywołuje endpointy aplikacji Portfolio Tracker.

## Komendy

```bash
npm install
npm run dev
npm run type-check
npm run deploy
```

## Konfiguracja

Wymagany sekret Workera:

```bash
wrangler secret put CRON_SECRET
```

Adres aplikacji jest ustawiony w `wrangler.jsonc` jako `APP_URL`.

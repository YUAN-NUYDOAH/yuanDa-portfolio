# 笪媛媛的个人主页

Local customization of [Naresh Khatri’s 3D Portfolio](https://github.com/Naresh-Khatri/3d-portfolio) (MIT). The original keyboard interaction, color palette, and 3D scene are kept; the content, voice, and joke layer have been rewritten for this site.

## Credit

- Original template: [Naresh-Khatri/3d-portfolio](https://github.com/Naresh-Khatri/3d-portfolio)
- License: [MIT](LICENSE), Copyright (c) 2026 Naresh Khatri

If you reuse or deploy this project, keep the license and a credit to the original author.

## Run locally

Prerequisites: Node.js 20.9+ and pnpm 11.

```bash
cd da-yuanyuan-portfolio
pnpm install
cp .env.example .env.local   # optional
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
pnpm build
pnpm start
```

```bash
pnpm lint
pnpm typecheck
```

## Environment

None of these are required to view the site.

| Variable | Required | Notes |
|---|---|---|
| `RESEND_API_KEY` | No | Needed together with `CONTACT_TO_EMAIL` for the contact form to send. Without them, the form is visible but returns 503. |
| `CONTACT_TO_EMAIL` | No | Server-only recipient for the contact form. Keep `src/data/config.ts` `email` empty so it is not shown on the public site. |
| `NEXT_PUBLIC_SITE_URL` | No | Public origin for metadata, sitemap, and OG URLs. Defaults to `http://localhost:3000`. |
| `NEXT_PUBLIC_WS_URL` | No | Realtime cursors, chat, and presence. Unset = static fallback. |
| `UMAMI_DOMAIN` / `UMAMI_SITE_ID` | No | Optional analytics. Nothing loads unless `UMAMI_SITE_ID` is set. |
| `NEXT_PUBLIC_REPORT_TEMPLATE_USAGE` | No | Opt-in only. If set to `true`, a deployed copy may report its hostname once per browser to the upstream template author. Default is off. |

## Customize

Personal content lives mainly in:

- `src/data/config.ts` — name, metadata, GitHub
- `src/data/constants.ts` — skills, experience, awards
- `src/data/projects.tsx` — selected work
- `public/assets/` — typography project cards and OG image (real screenshots can replace the cards later)

## Telemetry

The upstream template can report a deployment hostname once per browser. That ping is disabled here unless `NEXT_PUBLIC_REPORT_TEMPLATE_USAGE=true` is set explicitly.

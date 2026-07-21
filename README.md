# Upchat Landing

Marketing landing page for **Upchat** — AI agent tools platform.

## Stack

- Next.js 16 (App Router) + React + TypeScript
- Tailwind CSS
- next-intl (EN default + FR)
- OpenCode-authored plan: see `PLAN.md`

## Run

```bash
npm install
npm run dev
# open http://localhost:3000  → redirects to /en
# FR: http://localhost:3000/fr
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run lint` | ESLint |

## Structure (high level)

```
src/app/[locale]/     # locale-routed pages
src/components/       # UI + landing sections
messages/en.json      # English copy
messages/fr.json      # French copy
src/i18n/             # next-intl routing + request config
PLAN.md               # OpenCode implementation plan
```

## Notes

- No backend / auth / real billing — pricing is simulated.
- Design direction: light Vercel × OpenAI aesthetic.

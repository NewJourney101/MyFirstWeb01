# Farm2Home

A responsive React and TypeScript prototype for a multi-sided agricultural marketplace and supply-chain platform.

## Run locally

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal.

## GitHub Pages

The published site is served from the repository root on `main`. After making
changes, run `npm run build`, copy `dist/index.html` to `index.html` and
`404.html`, and copy `dist/assets/` into `assets/` before pushing `main`.

## Production build

```bash
npm run build
npm run preview
```

## Prototype routes

- `/` — Farm2Home homepage
- `/market` — multi-buyer product marketplace
- `/dashboard/farmer` — farmer dashboard and listing form
- `/dashboard/business` — restaurant and retailer dashboard
- `/dashboard/industry` — industrial procurement dashboard
- `/dashboard/warehouse` — warehouse inventory and receiving dashboard
- `/dashboard/admin` — platform administration dashboard

This is a frontend prototype using clearly labeled demo data. Live authentication, PostgreSQL inventory transactions, payment providers, delivery integrations, and sensor feeds are intentionally not represented as active services.
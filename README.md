# Farm2Home

Farm2Home is a responsive agricultural marketplace and supply-chain concept
designed to connect farmers, households, restaurants, retailers, industrial
buyers, warehouses, and platform administrators.

The prototype demonstrates how fresh produce can move from local farms to
buyers while keeping ownership, quantity, price, storage, and settlement
information visible at every stage.

## Live concept

- **Direct sourcing:** Farmers list harvests and choose how they sell ownership.
- **Multi-buyer marketplace:** Customers, restaurants, retailers, and industries
  can browse the same catalog with buyer-specific bulk context.
- **Bulk purchasing:** Restaurant, retailer, and industrial buyers can filter
  bulk supply and open procurement dashboards.
- **B2B bidding:** Middlemen and wholesalers can submit competitive offers on
  open farmer lots. Farmers can compare bids and accept the highest suitable
  offer or reject another offer.
- **Warehouse visibility:** Inventory separates Farm2Home-owned stock from
  farmer-owned stock.
- **Transparent dashboards:** Role-specific screens show orders, payments,
  inventory, contracts, deliveries, and operational alerts.
- **Working prototype interactions:** Search, category links, filters, sorting,
  cart, demo checkout, listing submission, notifications, and report download.

## Demo sections

- `/` - Homepage, fresh categories, featured products, audience information,
  warehouse story, and How It Works process.
- `/market` - Household marketplace.
- `/market?buyer=restaurant` - Restaurant bulk-buying view.
- `/market?buyer=Retailer` - Retail wholesale view.
- `/market?buyer=Industrial` - Industrial procurement view.
- `/market/bids` - B2B middleman bidding marketplace with open farmer lots.
- `/dashboard/farmer` - Listings, earnings, payments, and harvest transactions.
- `/dashboard/business` - Restaurant and retailer procurement.
- `/dashboard/industry` - Industrial requirements and contracts.
- `/dashboard/warehouse` - Batch ownership and receiving operations.
- `/dashboard/admin` - Platform activity, alerts, users, inventory, and reports.

All names, quantities, prices, locations, orders, stock, and settlements are
sample demo data. This prototype does not process real payments or maintain
real inventory. Browser-local storage is used for submitted harvest listings.

## Run locally

```bash
npm install
npm run dev
```

Open the local Vite address shown in the terminal.

## Production build

```bash
npm run build
npm run preview
```

The build script creates `dist/` and a `dist/404.html` SPA fallback. The
fallback allows direct marketplace and dashboard links to survive a browser
refresh on GitHub Pages.

## GitHub Pages deployment

Every push to `main` triggers `.github/workflows/deploy-pages.yml`, which:

1. Installs the Node.js dependencies.
2. Builds the React application.
3. Uploads `dist/` as the Pages artifact.
4. Deploys the artifact to GitHub Pages.

Live site: https://newjourney101.github.io/MyFirstWeb01/

## Technology

- React
- TypeScript
- Vite
- React Router
- Lucide icons
- GitHub Actions and GitHub Pages
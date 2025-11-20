# 🚀 CryptoDash

Crypto Dash is a React + TypeScript dashboard that surfaces live market data from the CoinGecko API. Track prices, volumes, market caps, and detailed metrics for any listed asset—all rendered with Tailwind UI components and Chart.js visualizations.

**Live Preview:** [crypto-dash-rpjw.vercel.app](https://crypto-dash-rpjw.vercel.app)

---

## Features

- **Real-time market table** with sortable columns for market cap, price, volume, and 24‑hour change.
- **Search & filtering** to quickly narrow results by coin name or ticker symbol.
- **Adjustable pagination window** (20–500 coins per request) to balance precision vs. performance.
- **Coin detail pages** featuring descriptions, key stats, category tags, external links, and 7‑day sparkline charts.
- **Responsive design** powered by Tailwind so the dashboard works seamlessly on desktop or mobile.
- **Client-side routing** with React Router for instant page transitions without full reloads.

---

## Tech Stack

- React 19 + TypeScript
- Vite 7 for bundling and lightning-fast dev server
- Tailwind CSS 4 (via `@tailwindcss/vite`) for utility-first styling
- React Router 7 for navigation
- Chart.js 4 & `react-chartjs-2` for time-series visualizations
- date-fns & `chartjs-adapter-date-fns` for timeline formatting

---

## Getting Started

### 1. Prerequisites

- Node.js 18+ (or any version supported by Vite 7)
- npm (comes with Node)

### 2. Install dependencies

```bash
cd /Users/colbalt9/Documents/crypto-dashboard
npm install
```

### 3. Configure environment variables

Create a `.env` file at the project root:

```bash
VITE_API_URL=https://api.coingecko.com/api/v3/coins/markets
VITE_COIN_API_URL=https://api.coingecko.com/api/v3/coins
```

> Both URLs are public CoinGecko endpoints. Consider adding a proxy or caching layer if you expect heavy traffic to avoid rate limits.

### 4. Run locally

```bash
npm run dev
```

Vite will print a local URL (default `http://localhost:5173`). The dev server features hot module reloading for a tight feedback loop.

### 5. Production build

```bash
npm run build    # type-check + bundle
npm run preview  # serve the production build locally
```

### 6. Linting

```bash
npm run lint
```

---

## Deployment

The project is currently deployed on Vercel: [crypto-dash-rpjw.vercel.app](https://crypto-dash-rpjw.vercel.app).

To deploy your own instance:

1. Push the repo to GitHub (or your preferred git host).
2. Import the repository into Vercel.
3. Set the same `.env` variables (`VITE_API_URL`, `VITE_COIN_API_URL`) in the Vercel project settings.
4. Trigger a deploy—Vercel detects the Vite app and uses `npm run build` automatically.

---

## Project Structure

```
src/
  components/     # Shared UI controls, cards, charts, utilities
  pages/          # Route-level screens (Home, About, CoinDetails, NotFound)
  types/          # TypeScript definitions for CoinGecko responses
  App.tsx         # Root component that orchestrates state & routing
  main.tsx        # Entry point with React Router setup
  index.css       # Tailwind entry + global styles
```

---

## Data & Rate Limits

- Data Source: [CoinGecko API](https://www.coingecko.com/en/api/documentation)
- Requests pulled directly from the browser; no API keys are required.
- Be mindful of CoinGecko's free-tier limits (50 calls/minute). Heavy usage should add debouncing, caching, or server-side proxying.

---

## Contributing

1. Fork the repo & create a feature branch.
2. Run `npm run lint` and `npm run build` before opening a PR.
3. Describe the feature/fix along with any screenshots or reproduction steps.

---

## License

This project is available under the MIT License. See `LICENSE` if present or add one that fits your needs.

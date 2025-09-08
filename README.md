# Byzon Web App

Modern React + Vite TypeScript application with a dashboard for conversions (BRL ⇄ USDT), payouts, customer management, and API key administration. Built with Tailwind CSS and shadcn/ui components.

## Tech Stack

- **Build tool**: Vite (^5)
- **Language**: TypeScript (^5)
- **Framework**: React (^18)
- **Routing**: React Router DOM (^6)
- **Data fetching/state**: @tanstack/react-query (^5)
- **UI**: shadcn/ui + Radix UI primitives
- **Styling**: Tailwind CSS (^3) + tailwindcss-animate
- **Icons**: lucide-react
- **Charts**: recharts

## Requirements

- Node.js 18+ (recommended: LTS)
- npm 9+ (or a compatible package manager)

## Getting Started

```sh
# Install dependencies
npm install

# Start the dev server (listens on port 8080)
npm run dev

# Type-checks, linting
npm run lint

# Production build
npm run build

# Preview the production build locally
npm run preview
```

Dev server configuration (from `vite.config.ts`):
- Host: `::` (IPv6 any)
- Port: `8080`

## Scripts

- `dev`: Start Vite dev server
- `build`: Build for production
- `build:dev`: Build in development mode
- `preview`: Preview the production build
- `lint`: Run ESLint across the project

## Project Structure

```
src/
  components/
    layout/
    ui/              # shadcn/ui components
  hooks/
  lib/
  pages/
  App.tsx
  main.tsx
```

Key files:
- `src/main.tsx`: App bootstrap and mount
- `src/App.tsx`: Providers (React Query, Tooltip), router and route definitions
- `src/pages/*`: Top-level routed pages
- `src/components/*`: Shared components and UI building blocks
- `tailwind.config.ts`: Tailwind theme and content paths

## Routing

The app uses React Router with an `AppShell` layout and the following routes:
- `/` → redirects to `/dashboard`
- `/dashboard` → main KPIs and recent transactions
- `/convert` → on-ramp (BRL → USDT) and off-ramp (USDT → BRL) quote/execute flow
- `/payouts` → create and list payout requests (PIX/Bank)
- `/customers` → manage senders/receivers and bank/wallet metadata
- `/api-keys` → create, view, and revoke API keys with scopes
- `*` → 404 Not Found

Routing entry: see `src/App.tsx` for `BrowserRouter`, `Routes`, and nested `AppShell`.

## UI/Design System

- Based on `shadcn/ui` components under `src/components/ui/*` (Radix UI under the hood)
- Tailwind CSS with a custom theme (colors, animations, fonts) in `tailwind.config.ts`
- Global utilities in `src/lib/utils.ts`

## State and Data

- React Query is initialized in `src/App.tsx` via `QueryClientProvider`
- Current data in pages is mocked for demonstration (no live backend integration)

## Aliases and Imports

- Path alias `@` points to `./src` (configured in `vite.config.ts`)
- Example: `import { Button } from '@/components/ui/button'`

## Styling

- Tailwind is enabled via `index.css` and configured in `tailwind.config.ts`
- Dark mode strategy: `class`
- Animations: `tailwindcss-animate`

## Accessibility

- UI built on Radix primitives where possible
- Keyboard and screen-reader support benefit from underlying Radix components

## Linting

- ESLint 9 with React and TypeScript plugins (`npm run lint`)

## Deployment

The app is a static SPA build via Vite. Typical options:

1) Static hosting (recommended)
   - Build: `npm run build` → outputs to `dist/`
   - Serve `dist/` on any static host (e.g., Netlify, Vercel, GitHub Pages, S3 + CloudFront)

2) Custom server
   - Any web server that can serve static files and fallback to `index.html` for SPA routing

Ensure your host is configured to fallback to `index.html` for unknown routes so client-side routing works.

## Features Overview

- Dashboard: KPIs (total volume BRL/USDT, transactions, success rate) and recent transactions table
- Convert: request quote with expiry timer and execute conversion (mocked flows)
- Payouts: create payouts to PIX or bank accounts and view list/history (mocked)
- Customers: create/edit customers with kind, document, PIX key, wallet, optional bank details
- API Keys: create keys with scopes, copy secret/prefix, and revoke (mocked)

## Notes

- There are no environment variables or backend API endpoints configured yet; all page data is currently mocked.
- If/when integrating a backend, add API clients and environment handling (e.g., using Vite env vars `import.meta.env`).

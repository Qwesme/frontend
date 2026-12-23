# forma.

A small furniture store front end, built with React, TypeScript and Vite as a learning project.
There is no backend yet: products come from a local file, the cart is saved in the browser,
and checkout is a demo that sends nothing.

## Setup

Requires Node.js 22.22 or newer.

```bash
npm install
npm run dev        # then open the address it prints, usually http://localhost:5173
```

## Other commands

```bash
npm test           # cart logic tests
npm run typecheck
npm run lint
npm run build
```

## Where things are

| Path | What's in it |
|---|---|
| `src/App.tsx` | The routes: which page shows for which URL |
| `src/pages/` | One component per page, each with its CSS Module |
| `src/components/` | Pieces shared between pages: header and footer, product card, quantity buttons |
| `src/cart/cart.ts` | Cart rules (no React), tested in `cart.test.ts` |
| `src/cart/CartProvider.tsx` | Shares the cart with the app and saves it to `localStorage` |
| `src/data/` | Product list and the functions that load it; swap these for `fetch()` later |
| `public/images/` | Photos, credited in [CREDITS.md](CREDITS.md) |

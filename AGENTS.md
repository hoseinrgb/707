# SHOP707 — working notes

- Single-page React 18 + Vite 5 storefront. No backend: cart, wishlist and profile live in `localStorage` (`shop707:cart`, `shop707:wishlist`, `shop707:profile`).
- Routing is a tiny history-API router in `src/lib/router.jsx` (`Link`, `useRouter`); routes are mapped in `src/App.jsx`. Unknown paths render the in-app 404.
- All imagery is local in `src/assets/images` and imported only through `src/data/images.js`; products and gallery panels in `src/data/products.js` / `src/data/lookbook.js` reference that registry, so swapping an image is a one-file change.
- Fonts are bundled via `@fontsource` (Vazirmatn variable for Persian, Anton for the Latin display type) — no runtime network needed.
- Run in the sandbox: `docker compose -f docker-compose.base44.yml up -d` (node:22, source bind-mounted at `/app`, `node_modules` named volume, `npm install` then `vite` on port 3000).
- Build check: `docker compose -f docker-compose.base44.yml exec -T web npm run build`.
- Vite `allowedHosts` is extended only when `BASE44_PREVIEW_MODE=1` (adds `.$BASE44_SANDBOX_HOST_DOMAIN`).
- Checkout is intentionally not wired to a payment provider: the drawer button only shows a "payment coming soon" note.

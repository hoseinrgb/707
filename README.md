# SHOP707

RTL Persian streetwear storefront — dark brutalist, high-fashion look.
React 18 + Vite 5, no backend.

## Sections (home)

1. Sticky RTL header — logo and nav on the right, search / wishlist / account / cart on the left; cart opens a left-side drawer.
2. Hero — giant `SHOP707` display type behind the hooded puffer, technical labels, edge thumbnails, scanner line.
3. Drop 01 / Armor — Persian headline, puffer showcase with red `دراپ ۰۱` badge, crosshair markers, pulsing hotspot that opens quick view.
4. Lookbook — six-panel curved 3D ring (straightens on scroll, hover/focus highlight, `خرید سریع` overlay); flat swipeable strip on mobile; title and quick-view actions bottom-left.
5. Manifesto + footer strip of monochrome thumbnails.

Other routes: `/shop` (`?cat=men|women`, `?q=`), `/about`, `/contact`, `/wishlist`, `/account`.

## Swapping images

All images are local files in `src/assets/images/` and are referenced only from `src/data/images.js`:

| Key | File | Used by |
| --- | --- | --- |
| `pufferHero` | `puffer-hero.webp` | hero jacket |
| `pufferArmor` | `puffer-armor.webp` | armor showcase |
| `look` (6) | `look-01..06.webp` | lookbook ring, product galleries |
| `teeMen` | `look-07.webp` | men's oversized T-shirt (`tee-07`) |
| `trousers` | `look-08.webp` | cargo trousers (`trousers-08`) |
| `teeWomen` | `look-09.webp` | women's oversized T-shirt (`tee-women-09`) |
| `frames` (6) | `frame-01..06.webp` | product quick-view gallery |
| `thumbs` (6) | `thumb-01..06.webp` | hero edge thumbs, footer strip, manifesto |

Replace a file (same name) or change the import in `images.js`. Product data lives in `src/data/products.js`, lookbook panels in `src/data/lookbook.js`.

## State

Cart, wishlist and profile are stored in `localStorage` (`shop707:*` keys). Checkout is not connected to a payment provider yet.

## Scripts

```bash
npm install
npm run dev      # vite on port 3000
npm run build    # production build to dist/
```

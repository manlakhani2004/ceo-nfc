# Qrious Tech — NFC Digital Business Card

Company-level digital business card for **Qrious Tech Team LLP**, opened by tapping the physical NFC card.
Built with React + Vite + Tailwind CSS v4, Framer Motion, Lucide and `qrcode`.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

## Deploy

1. Deploy `dist/` to any static host (Vercel, Netlify, …). No backend is needed.
2. Set `VITE_CARD_URL` to the final public URL (see `.env.example`) and rebuild.
   This adds canonical/og:url tags and pins the QR code to that URL.
   Without it, the QR code encodes whatever URL the page is served from.
3. Write the same URL to the NFC card.
4. Serve `/Qrious-Tech.vcf` as `text/vcard` (already set for Vercel in `vercel.json`).
   On another host, set that header yourself, or iPhones won't open the contact sheet.

## Pages

| URL | Page |
| --- | --- |
| `/` | The NFC business card |
| `/products` | All products, filterable by sector (`/products?sector=ai`, `healthcare`, …) |
| `/products/:id` | One product's details, e.g. `/products/hirematch` |
| `/services` | Services: core capabilities, engagement models, how it works, technologies, FAQ |
| `/services/:id` | One service's details, e.g. `/services/48-hour-talent-matching` |

These are client-side routes, so the host must send unknown paths to `index.html`.
`vercel.json` already does this.

## Where things live

| What | File |
| --- | --- |
| Company details, links, socials | `src/data/company.js` |
| Products: all 33, plus the 6 featured on the card | `src/data/allProducts.js` |
| Product long-form details (loaded only on product pages) | `src/data/productDetails.js` |
| Services content (all pages) | `src/data/services.js` |
| Product images (`thumb/` for the grid, `hero/` for detail pages) | `src/assets/products/` |
| Saved contact (`/Qrious-Tech.vcf`, generated at build time) | `src/utils/generateVCard.js` + `vite.config.js` |
| QR rendering / PNG download | `src/utils/generateQRCode.js` |
| Brand colors & fonts | `src/index.css` (`@theme`) |

All content, logos and product images are taken from the official website, https://qtech-drab.vercel.app/.
The social links are the accounts that site lists in its Organization schema. The company publishes no YouTube channel, so the card doesn't show one.

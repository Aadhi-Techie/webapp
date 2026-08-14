# SHAXIAO — Digital Showroom Concept

A premium, cinematic digital showroom concept built for Shaxiao Furniture,
using real product photography extracted from Iris's catalogues (Sofa
Series, Single Chairs, Dining Chairs, Soft Bed Series, Coffee Tables / TV
Cabinets).

This is a **demo / pitch build** — a B2B furniture catalogue experience, not
an ecommerce store. There is no cart or checkout. The goal is product
discovery, brand perception and enquiry conversion ("Request Quote" /
"Start an Enquiry" → WhatsApp).

---

## Running locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build a production bundle:

```bash
npm run build
npm run preview   # serve the built dist/ folder locally
```

---

## Project structure

```
src/
  components/       Reusable UI (Navbar, Footer, ProductModal, Preloader, RevealText)
  sections/          Page sections (Hero, CollectionExplorer, SignatureCollection,
                     ProductGrid, Spaces, Editorial, FinalCTA)
  data/
    products.js      Product + collection data model (single source of truth)
    config.js        Brand config — WhatsApp number, email, location
  App.jsx            Wires all sections together
  index.css          Design tokens, global styles, grain texture, reveal utilities
public/
  assets/            Real Shaxiao product photography, organised by category
                      (sofa/, single/, dining/, bed/, coffee/), extracted
                      from the supplied PDF catalogues and optimised to WebP.
```

## Adding / editing products

Everything renders from `src/data/products.js`. To add a new piece:

```js
{
  id: 'unique-slug',
  name: 'Product Name',
  collection: 'sofas',       // must match a COLLECTIONS id
  category: 'Sofas',
  image: A('sofa', 12),       // cover image
  gallery: [A('sofa', 12), A('sofa', 13)],
  description: 'Short editorial description.',
  dimensions: 'W 000 · D 000 · H 000 cm (approx.)',
  materials: 'Upholstery, frame material',
}
```

Drop new photography into `public/assets/<category>/` (WebP recommended,
resized to ~1800px on the long edge for performance) and reference it with
the `A('folder', number)` helper at the top of `products.js`, or a direct
`/assets/...` path.

## Reconfiguring contact / enquiry

Edit `src/data/config.js`:

```js
export const SITE = {
  whatsappNumber: '8613800000000', // replace with the real number, no + or spaces
  email: 'sales@shaxiao-furniture.com',
  location: 'Foshan, Guangdong · China',
}
```

Every "Request Quote" and "Start an Enquiry" button builds a `wa.me` link
from this number automatically, pre-filled with the relevant product name.

## Notes for a production handoff

- Replace placeholder dimensions/materials copy with verified spec-sheet
  data per SKU.
- Swap in final, colour-graded product photography where available —
  current imagery is extracted directly from the supplied PDF catalogues.
- Consider a CMS (e.g. Sanity, Contentful) or simple JSON feed if the
  catalogue will be updated frequently by non-developers.
- Add real Open Graph / social share images and analytics before launch.

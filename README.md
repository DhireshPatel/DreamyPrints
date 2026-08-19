# Dreamy Prints — Raksha Bandhan Special Store

A complete, production-quality Next.js storefront for Dreamy Prints, a
personalized printing/gifting brand. Built with the App Router, plain
JavaScript (no TypeScript), JSX, and CSS Modules (no Tailwind/Bootstrap/MUI).

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000

To create a production build:

```bash
npm run build
npm start
```

## Before you go live

1. **Set your WhatsApp number.**
   Open `config/site.js` and replace:

   ```js
   export const WHATSAPP_NUMBER = "7023781484";
   ```

   with your real WhatsApp Business number in international format,
   digits only (e.g. `919876543210`). Every "Order on WhatsApp" button
   across the site reads from this single value.

2. **Set your production domain.**
   Open `config/site.js` and update:

   ```js
   export const SITE_URL = "https://dreamyprints.in";
   ```

   This is used for SEO metadata only — the WhatsApp product links
   themselves are generated automatically from the browser's current
   origin (`window.location.origin`), so they work correctly on both
   `localhost` and your production domain without any changes.

3. **Replace placeholder images.**
   All product photos and the logo are elegant placeholder SVGs located in
   `public/logo.png` and `public/products/*.svg`. Swap these files for your
   real photography — keep the same file names, or update the `image` path
   for each product in `data/products.js`.

4. **Update your Instagram link** in `config/site.js` under `SOCIAL`.

## Adding or editing products

All product data lives in `data/products.js`. Add a new object to the
`products` array — the shop page, homepage, and product detail pages will
pick it up automatically. No UI component needs to change.

## Project structure

```
app/                  Routes (App Router)
  layout.jsx           Root layout (announcement bar, navbar, footer, floating CTA)
  page.jsx              Homepage
  shop/                 /shop — catalogue, search, filter, sort
  product/[slug]/       /product/[slug] — dynamic product detail pages
  about/                /about
  contact/              /contact

components/            Reusable UI components (Navbar, Hero, ProductCard, ...)
data/products.js       Central product data source
lib/whatsapp.js        Centralized WhatsApp URL + message generation
lib/utils.js            Price formatting & discount calculation helpers
config/site.js         WhatsApp number, site name/URL, social links
public/                Logo + product placeholder images
styles/globals.css     Design tokens (CSS variables) + base styles
```

## Notes

- No cart, login, or payment gateway — by design. The flow is
  **Product → WhatsApp → Order**, to minimize friction for customers
  coming from Instagram/Google.
- The codebase is intentionally structured so a cart, payments, an admin
  dashboard, or order database can be added later without a rewrite.

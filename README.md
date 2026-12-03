# Kinari Ethnic Wear

Website for Kinari: pure cotton kurtis, kurti with dupatta sets and co-ord sets, ordered on WhatsApp.

Built with Vite, React, React Router v6, Tailwind CSS, Framer Motion and lucide-react. No backend.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

`vercel.json` and `public/_redirects` (Netlify) make page refreshes work on any route.

## Where things live

| What | File |
| --- | --- |
| WhatsApp number, Instagram, Facebook, email, city | `src/config.js` |
| Products and categories | `src/data/products.js` |
| WhatsApp message templates | `src/utils/whatsapp.js` |
| Brand colours and fonts | `tailwind.config.js` |
| Customer reviews | `src/pages/Home.jsx` (`REVIEWS`) |
| FAQs (payment, exchanges) | `src/pages/Contact.jsx` (`FAQS`) |
| Privacy policy and terms | `src/pages/Legal.jsx` |
| Images | `public/` (`logo.png`, `kinari-skyline.svg`, `images/`, `products/`) |

## Placeholders to replace before launch

- `src/config.js`: `WA_NUMBER` (digits only, e.g. `919876543210`), `WA_DISPLAY`, `CONTACT_EMAIL`, `CITY`, `FACEBOOK_URL`
- `src/data/products.js`: `price: '[price]'` on all 6 products (use numbers, e.g. `1499`)
- `public/products/kalyani.webp`, `yaman.webp`, `sarson.webp`: illustrated placeholders; replace with real photos (same file names)
- `public/images/category-dupatta.webp`: placeholder for the Kurti with Dupatta category card
- `src/pages/Home.jsx`: the 3 reviews (`[Customer review…]`, `[Customer name]`, `[City]`)
- `src/pages/Contact.jsx`: payment options and exchange policy FAQ answers
- `src/pages/Legal.jsx`: full privacy policy and terms
- Footer newsletter (`src/components/Footer.jsx`): shows a thank-you message only; connect it to Mailchimp, Brevo, etc.

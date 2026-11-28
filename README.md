# Whisker & Bowl — demo cat food store

A static storefront (HTML/CSS/vanilla JS, no build step): product catalog with filters and search, a cart drawer saved in `localStorage`, free-shipping progress bar, FAQ and newsletter form.

## Run locally

Open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
```

## Deploy — Cloudflare Pages (recommended, free, commercial use OK)

1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
3. Pick the repo. Framework preset: **None**. Build command: *(empty)*. Output directory: `/`.
4. Deploy. Every push to `main` redeploys automatically.

## Deploy — GitHub Pages (quick test)

Repo → **Settings → Pages → Deploy from a branch → `main` / root**.
Note: GitHub Pages' terms aren't meant for commercial/e-commerce sites; use it for testing.

## Going live for real

Checkout is a demo. To take payments, swap the checkout handler in `app.js` for Stripe Payment Links / Checkout, Shopify Buy Button, or Snipcart.

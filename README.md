# Oriel: order ahead

An order-ahead site for Oriel, a coffee bar and roastery in Fitzroy, Melbourne, built with Vite and React.

Customers pick an item and choose its size, milk, extras and a special request in a sheet. They then choose a pickup time, give a name and mobile number, and pay at the counter.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/
```

## Edit the menu

Everything a customer sees comes from `src/data.js`:

- `shop`: name, opening hours (minutes from midnight, Melbourne time), the hours text and the map link.
- `categories`: the menu sections and their items, each with `name`, `desc`, `price` and `options`.
- Option groups:
  - `one`: required, pick one; the first choice is the default.
  - `any`: optional checkboxes; `max: 1` means pick at most one.
  - `text`: a free-text field.

  Every item also gets a "Special requests" field.

## Taking real orders

`shop.orderEndpoint` is empty, so the site runs in **preview mode**. The order flow works end to end, but nothing is sent, and the confirmation says so.

To take real orders, set `orderEndpoint` to a URL that accepts a JSON `POST`. Any of these would work: a Square or Shopify webhook, a serverless function, or a form service. The payload looks like this:

```json
{ "number": "628", "pickup": "7:10", "name": "Sam", "phone": "0400 000 000", "note": "",
  "lines": [{ "item": "Flat white", "qty": 2, "options": "Extra single shot", "total": 12.6 }],
  "total": 12.6 }
```

## Placeholders to replace

- Hours, prices and the menu are invented.
- The photos in `public/img/` are licensed stock. Their credits are in `src/credits.json` and on `credits.html`.

## Deploy

Pushing to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). In the repository's settings, set **Pages → Source** to **GitHub Actions**.

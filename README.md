# Bake Shop — POS

**A bakery register, without the enterprise bloat.**

A browser-based point-of-sale demo for a small bakery. Pick a product, build an order, check out, and see what sold. Simple on the surface, object-oriented underneath.

## Why this exists

Inspired by my second-semester object-oriented programming coursework. This is a modern, AI-assisted web rebuild of the original project idea, not the original coursework source code.

## What it does

- Search and filter a bakery catalogue by category.
- Build orders with quantity controls and stock validation.
- Simulate cash and card checkout, including change calculation.
- Generate printable receipts and deduct stock after checkout.
- Manage inventory and flag low-stock products.
- View sales totals, transaction history and export CSV reports.
- Persist sales and inventory in browser local storage.

## Under the hood

HTML, CSS and vanilla JavaScript. No frameworks, no build step, no runtime dependencies.

| Class | Responsibility |
| --- | --- |
| `Product` | Validate and represent product data |
| `Inventory` | Track stock and apply deductions |
| `Cart` | Manage quantities and calculate totals |
| `BakeryPOS` | Coordinate checkout, transactions and sales reporting |

The domain logic lives in `models.js`, independent of browser rendering. Prices use integer pence to avoid floating-point rounding in calculations. `app.js` handles UI and local storage.

## Run locally

Open `index.html` in a modern browser, keeping the other files in the same folder. Alternatively, serve the directory with Python:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Tests

With Node.js 18+ installed:

```bash
node --test tests/models.test.js
```

Tests cover totals, stock limits, payment validation, change, checkout, sales aggregation and persistence round trips.

## Scope

This is a portfolio demonstration with sample products and simulated payments. It is not a production POS: there is no payment gateway, authentication, shared database, multi-register synchronisation or tax/accounting integration. Browser storage is local to the current device and can be cleared. Next steps would include a server-side database and API, role-based access, and integration with an appropriate payment provider.

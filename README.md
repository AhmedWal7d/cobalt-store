# Cobalt — full-stack ecommerce store

A complete demo store: **Express** REST API + **React** (Vite) storefront served from one Node service, so the API and the shop live at the same URL.

Live: _deployed URL goes here_

## What is in it

**Storefront**
- Home page with a featured hero, category grid, curated rows and a new-arrivals row
- Catalogue with search, category filter, price range, sorting and pagination
- Product pages with specs, stock, quantity picker and related products
- Cart with quantity controls and a live summary (free delivery over EGP 1,500)
- Checkout with delivery details and card / cash-on-delivery selection
- Register, login, and an account page listing your orders

**Admin desk** (`/admin`, admin account only)
- Revenue, orders, units sold, customers and low-stock stats
- Orders table with a status selector (pending → processing → shipped → delivered / cancelled)
- Products table with create, edit and delete

**API**
- `GET /api/health`, `/api/categories`, `/api/products` (q, category, min, max, sort, page, limit)
- `GET /api/products/:slug`
- `POST /api/auth/register`, `/api/auth/login`, `GET /api/auth/me`
- `POST /api/orders`, `GET /api/orders/mine`
- `GET /api/admin/stats|orders|products`, `PATCH /api/admin/orders/:id`, `POST|PUT|DELETE /api/admin/products`

## Run it locally

```bash
npm install
npm run build      # builds the React app into client/dist
npm start          # Express serves the API and the built storefront on :3000
```

For frontend development with hot reload:

```bash
npm run dev        # Vite on :5173, proxies /api to :3000
npm start          # API on :3000
```

## Accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@cobalt.store` (or `ADMIN_EMAIL`) | `Cobalt2026!` (or `ADMIN_PASSWORD`) |
| Customer | create one at `/register` | — |

Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `JWT_SECRET` and `DATA_DIR` as environment variables in production.

## Data

No external database: the store persists to a JSON file (`data/db.json`, seeded on first boot with 24 products across 6 categories, plus five sample orders). `npm run seed` resets it. On a host with an ephemeral filesystem the data resets on each redeploy — that is the one trade-off of the free setup.

## Stack

Express 4 · React 18 · React Router 6 · Vite 5 · bcryptjs · jsonwebtoken. Product artwork is inline SVG generated per product, so the repo carries no image assets.

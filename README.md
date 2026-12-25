<div align="center">

# Martique

**A marketplace for digital products, made by independent creators.**

Templates, UI kits, source code, graphics, illustrations, e-books and presentations.<br>
Buyers pay once and download straight away. Sellers keep 90% of every sale.

[**Visit the live site**](https://themartique.vercel.app) · [Server repository](https://github.com/shariardipto/martique-server) · [API status](https://martique-api.vercel.app/api/v1/health)

![Next.js 16](https://img.shields.io/badge/Next.js-16-2e2c2f?logo=nextdotjs)
![React 19](https://img.shields.io/badge/React-19-2e2c2f?logo=react)
![TypeScript 6](https://img.shields.io/badge/TypeScript-6-2e2c2f?logo=typescript)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-2e2c2f?logo=tailwindcss)
![Better Auth](https://img.shields.io/badge/Better_Auth-1.7-2e2c2f)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-2e2c2f?logo=mongodb)

<a href="https://themartique.vercel.app"><img src=".github/screenshots/home.webp" alt="The Martique home page: the name in big cartoon letters, a rainbow running across a night sky, a search field and a button to explore products" width="100%"></a>

</div>

## Contents

- [About](#about)
- [Screenshots](#screenshots)
- [Key features](#key-features)
- [Packages](#packages)
- [How it fits together](#how-it-fits-together)
- [Run it on your computer](#run-it-on-your-computer)
- [Pages](#pages)
- [Project structure](#project-structure)

## About

Martique gives independent creators a shop of their own, and gives buyers one place to search, compare, pay and download.

This repository is the website: the public pages, the checkout, and the dashboards for buyers, sellers and admins. The rules about money, access and files live in the [server repository](https://github.com/shariardipto/martique-server).

Payments run in **test mode**, so no real money moves. Outside Bangladesh, you can try a purchase with Stripe's test card `4242 4242 4242 4242`, any future date and any CVC. In Bangladesh, the sandbox page of SSLCommerz opens instead.

## Screenshots

The products in these pictures are real open-source and public domain work, and each listing names its author and licence. The shops, buyers, orders and reviews are sample data.

### The home page is one long story

<table>
  <tr>
    <td width="50%"><img src=".github/screenshots/featured.webp" alt="Featured products in open boxes on a conveyor belt, next to a gumball machine"><br><b>Featured products</b> roll by on a factory belt</td>
    <td width="50%"><img src=".github/screenshots/trending.webp" alt="An octopus under water holding the best-selling products in its arms"><br><b>Trending products</b>, one in every arm</td>
  </tr>
  <tr>
    <td><img src=".github/screenshots/wagon.webp" alt="A train on a bridge where every wagon carries one product type"><br><b>Product types</b> pass by as a train</td>
    <td><img src=".github/screenshots/recent.webp" alt="Four bottles on a beach, each with a new product and its date"><br><b>New products</b> wash ashore in bottles</td>
  </tr>
</table>

### The colours follow the product

Buttons, prices and awnings take the colour of the product or category on the page.

<img src=".github/screenshots/colours.webp" alt="Three product pages side by side in blue, pink and green" width="100%">

### Finding something

<table>
  <tr>
    <td width="50%"><img src=".github/screenshots/explore.webp" alt="The Explore page with a shelf of product types, filters and product cards"><br><b>Explore</b>: search, filters, sorting and page numbers</td>
    <td width="50%"><img src=".github/screenshots/product.webp" alt="A product page with a large preview, file details, the price and buttons to buy, save, compare and share"><br><b>Product page</b>: preview, file details and price</td>
  </tr>
  <tr>
    <td><img src=".github/screenshots/assistant.webp" alt="The AI assistant suggests a blog theme and a set of vintage flower plates, with a reason for each"><br><b>AI assistant</b>: real products, with a reason for each one</td>
    <td><img src=".github/screenshots/compare.webp" alt="Three website templates on a podium, ranked by price"><br><b>Compare</b>: up to three products, ranked by what matters to you</td>
  </tr>
  <tr>
    <td><img src=".github/screenshots/store.webp" alt="A seller's page drawn as a shop front with a verified badge, sales and rating"><br><b>Store page</b>: every seller has a shop front</td>
    <td><img src=".github/screenshots/cart.webp" alt="The cart with three products on a belt and a receipt with the total"><br><b>Cart</b>: with a running receipt</td>
  </tr>
</table>

### Two currencies, picked by location

<table>
  <tr>
    <td width="50%"><img src=".github/screenshots/checkout-taka.webp" alt="The checkout with prices in taka and SSLCommerz as the payment company"><br><b>In Bangladesh</b>: taka, through SSLCommerz</td>
    <td width="50%"><img src=".github/screenshots/checkout-dollar.webp" alt="The same checkout with prices in US dollars and Stripe as the payment company"><br><b>Everywhere else</b>: US dollars, through Stripe</td>
  </tr>
</table>

### A dashboard for every role

<table>
  <tr>
    <td width="50%"><img src=".github/screenshots/buyer.webp" alt="The buyer's overview with a shelf of bought products and download buttons"><br><b>Buyer</b>: everything you've bought, on one shelf</td>
    <td width="50%"><img src=".github/screenshots/receipt.webp" alt="An order with its downloads, payment steps and a printable receipt"><br><b>Buyer</b>: an order with its receipt</td>
  </tr>
  <tr>
    <td><img src=".github/screenshots/seller.webp" alt="The seller's overview with three best sellers on a podium and the total earnings"><br><b>Seller</b>: best sellers and earnings</td>
    <td><img src=".github/screenshots/earnings.webp" alt="The seller's earnings with gross sales, the 10 percent commission and monthly charts"><br><b>Seller</b>: what is left of every sale</td>
  </tr>
  <tr>
    <td><img src=".github/screenshots/admin.webp" alt="The admin's overview with trays of pending approvals, revenue, orders and users"><br><b>Admin</b>: what waits for a decision</td>
    <td><img src=".github/screenshots/admin-products.webp" alt="The admin's product list with buttons to view, approve and reject"><br><b>Admin</b>: approving new products</td>
  </tr>
</table>

### On a phone

<img src=".github/screenshots/phones.webp" alt="Five phone screens: home, explore, a product, the seller dashboard and the buyer dashboard" width="100%">

## Key features

**Everyone**
- Search, filters, sorting and page numbers that work together and stay in the page address, so a result can be shared
- An AI assistant that turns "I run a small restaurant" into products that are really on sale. If the AI is busy, it falls back to an ordinary search
- Prices in taka or dollars, chosen automatically by location
- A calm version of every animation for people who ask their device for less motion

**Buyers**
- Login with email or Google, and password reset by email
- Cart, wishlist, coupons, and payment through Stripe or SSLCommerz
- Purchases with printable receipts, private downloads, and a note when a product gets a new version
- One review per purchase, which can be edited or deleted
- Twenty drawn avatars to choose from, or a photo of your own

**Sellers**
- An application with a visible status, a public store page and a verified badge
- Private product files up to 100 MB, and an AI helper that improves the product text
- Sales, earnings after the 10% commission, monthly charts and a CSV export

**Admins**
- Approval of sellers and products, with a written reason for every rejection
- Users, roles and blocking, plus orders, payments, reviews, categories and coupons
- Featured products and creators on the home page, chosen by hand or left to the ratings and sales
- Charts of revenue, sales, registrations and categories, counted from the database

## Packages

| Purpose | Packages |
| --- | --- |
| Framework | `next` (App Router), `react`, `react-dom`, `typescript`, `server-only` |
| Design | `tailwindcss`, `tw-animate-css`, `radix-ui` with shadcn/ui, `lucide-react`, `class-variance-authority`, `cn`, `cmdk` |
| Motion | `motion`, `lenis`, and CSS animations |
| Login and email | `better-auth`, `@better-auth/mongo-adapter`, `mongodb`, `nodemailer` |
| Data and forms | `@tanstack/react-query`, `react-hook-form`, `@hookform/resolvers`, `zod` |
| Charts and messages | `recharts`, `sonner` |
| Files and hosting | `@vercel/blob`, `@vercel/functions` |

The drawings are original SVG artwork made for this site. Most of them are in [`src/components/art`](src/components/art).

## How it fits together

```mermaid
flowchart LR
    browser["Visitor's browser"]
    web["Website (this repository)<br/>Next.js, Better Auth"]
    api["API<br/>Express"]
    db[("MongoDB")]
    pay["Stripe<br/>SSLCommerz"]
    blob["Private file storage"]
    ai["AI model<br/>(OpenRouter)"]

    browser -- "pages, login" --> web
    browser -- "data, with a short-lived token" --> api
    web -- "public lists" --> api
    web -- "accounts, sessions" --> db
    api --> db
    api -- "checks payments" --> pay
    api -- "one-minute links" --> blob
    api --> ai

    %% An empty corner, so GitHub's zoom buttons cover nothing
    api ~~~ corner
    corner["&nbsp;<br/>&nbsp;<br/>&nbsp;<br/>&nbsp;<br/>&nbsp;<br/>&nbsp;"]:::free
    classDef free fill:none,stroke:none
```

1. **Better Auth** runs here and keeps the session in a cookie. For the API it hands out a signed token that lasts 15 minutes.
2. The **API** checks that token and reads the user's role from the database on every request. The website hides what a role can't use, but the API is what enforces it.
3. **Private routes** send signed-out visitors to the login page and bring them back afterwards. Reloading a private page keeps you logged in.

## Run it on your computer

You need [Node.js](https://nodejs.org) 24, a MongoDB database, and the [server](https://github.com/shariardipto/martique-server) running on port 5000.

```bash
git clone https://github.com/shariardipto/martique.git
cd martique
npm install
cp .env.example .env.local
npm run dev
```

Fill in `.env.local`, then open http://localhost:3000. Your own computer has no location, so prices are in taka there.

| Name | Needed | What it is |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_URL`, `BETTER_AUTH_URL` | Yes | Address of this website |
| `NEXT_PUBLIC_API_URL` | Yes | Address of the server |
| `BETTER_AUTH_SECRET` | Yes | A long random text, for example from `openssl rand -base64 32` |
| `MONGODB_URI`, `MONGODB_DB_NAME` | Yes | The same database the server uses |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | For Google login | From the Google Cloud console |
| `SMTP_USER`, `SMTP_PASS` | For password reset | The mail account that sends the link. With Gmail, use an app password |
| `SMTP_HOST`, `SMTP_PORT`, `EMAIL_FROM` | No | Only for a mail service other than Gmail |

Only names that start with `NEXT_PUBLIC_` reach the browser. Everything else stays on the server, and `.env.local` is never committed.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site at http://localhost:3000 |
| `npm run build`, then `npm start` | Builds and runs the production version |
| `npm run typecheck` | Checks the types |
| `npm run lint` | Checks the code style |

## Pages

| Who | Pages |
| --- | --- |
| Everyone | `/`, `/explore`, `/products/[slug]`, `/sellers/[slug]`, `/finder`, `/compare`, `/become-a-seller`, `/about`, `/contact`, `/terms`, `/privacy` |
| Signed out | `/login`, `/register`, `/forgot-password`, `/reset-password` |
| Signed in | `/cart`, `/checkout`, `/payment/success`, `/payment/failed`, `/payment/cancelled`, `/profile` |
| Buyers | `/dashboard/buyer`: overview, purchases, downloads, wishlist, reviews, profile |
| Sellers | `/dashboard/seller`: overview, products, add product, sales, earnings, reviews, profile |
| Admins | `/dashboard/admin`: overview, users, applications, verification, products, reviews, categories, coupons, featured products and creators, orders, payments, profile |

## Project structure

```
src/
├── app/          Pages and layouts, one folder per address
├── features/     One folder per part of the shop: home, products, checkout, dashboard, finder …
├── components/
│   ├── art/      Every drawing on the site
│   ├── layout/   Navigation bar, phone menu, footer
│   ├── shared/   Pieces used by several features
│   └── ui/       Buttons, fields, dialogs and other basics
├── lib/          API calls, login, money and date formats
├── theme/        The colours that follow the product
└── proxy.ts      Sends signed-out visitors to the login page and notes their region
```

The site is hosted on Vercel. Every push to `main` publishes a new version.

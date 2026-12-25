# Martique

A marketplace for digital products. Independent creators sell website templates, UI kits, source code, graphics, illustrations, e-books and presentations. Buyers pay once and download straight away.

![The Martique home page](.github/preview.jpg)

- **Live site:** https://themartique.vercel.app
- **API:** https://martique-api.vercel.app/api/v1/health
- **Server code:** https://github.com/shariardipto/martique-server

This repository is the website: every public page, the checkout, and the dashboards for buyers, sellers and admins. The rules about money, access and files live in the server repository.

## Key features

**For everyone**
- A home page drawn as one long story: a rainbow that runs into a machine, products on conveyor belts, a train of product types, and a sea of best sellers
- The colours of the whole site follow the category or product you're looking at
- Search, filters, sorting and page numbers that work together and live in the page address
- Prices in taka for visitors in Bangladesh and in dollars everywhere else, picked automatically from their location
- An AI assistant that turns "I run a small restaurant" into real products, with a reason for each one
- Comparison of up to three products

**For buyers**
- Email or Google login, cart, wishlist, coupons, and payment through Stripe or SSLCommerz
- Purchases with receipts, private downloads, and a note when a product you own gets a new version
- One review per purchase, which can be edited or deleted
- A profile with twenty drawn avatars to choose from, or a photo of your own. New members start with a random one

**For sellers**
- An application form with a visible status, a public store page and a verified badge
- Product uploads with private file storage, and an assistant that improves the product text
- Sales, 90% earnings, monthly charts and a CSV export

**For admins**
- Approval of sellers and products, with a written reason for every rejection
- Users, roles and blocking, plus orders, payments, reviews, categories and coupons
- Charts of revenue, sales, registrations and categories, counted from the database

## Built with

| Purpose | Packages |
| --- | --- |
| Framework | `next` (App Router), `react`, `typescript` |
| Design | `tailwindcss`, shadcn/ui on `radix-ui`, `lucide-react`, `class-variance-authority`, `cmdk` |
| Motion | `motion`, `lenis`, CSS animations |
| Login | `better-auth`, `@better-auth/mongo-adapter`, `mongodb` |
| Data and forms | `@tanstack/react-query`, `react-hook-form`, `@hookform/resolvers`, `zod` |
| Charts and messages | `recharts`, `sonner` |
| File upload | `@vercel/blob` |

## Run it on your computer

You need Node.js 24, a MongoDB database, and the [server](https://github.com/shariardipto/martique-server) running on port 5000.

```bash
git clone https://github.com/shariardipto/martique.git
cd martique
npm install
cp .env.example .env.local
npm run dev
```

Fill in `.env.local`:

| Name | What it is |
| --- | --- |
| `NEXT_PUBLIC_APP_URL`, `BETTER_AUTH_URL` | Address of this website |
| `NEXT_PUBLIC_API_URL` | Address of the server |
| `BETTER_AUTH_SECRET` | A long random text, for example from `openssl rand -base64 32` |
| `MONGODB_URI`, `MONGODB_DB_NAME` | The same database the server uses |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Optional, for Google login |

Only names that start with `NEXT_PUBLIC_` reach the browser. Everything else stays on the server.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site at http://localhost:3000 |
| `npm run build` and `npm start` | Builds and runs the production version |
| `npm run typecheck` | Checks the types |
| `npm run lint` | Checks the code style |

## Where things are

```
src/app         Pages and layouts, one folder per address
src/features    One folder per part of the shop: products, checkout, dashboard, finder …
src/components  Shared pieces: layout, forms, buttons, and every drawing (in `art`)
src/lib         API calls, login, money and date formats
src/proxy.ts    Sends signed-out visitors to the login page and remembers their region
```

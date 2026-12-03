# Mini ecommerce app (lucidly technical assignment)

A small ecommerce frontend built with Next.js (App Router) for a technical assignment. It has a product listing, product detail pages, a cart side panel, and a validated checkout flow. All data is mocked and there is no backend.

**Live demo:** https://mini-ecommerce-app-pied.vercel.app/

## Tech stack

- Next.js (App Router) with TypeScript
- Tailwind CSS and shadcn/ui
- Jotai for cart state
- Zod for validation, with React Hook Form to manage the checkout form

## Getting started

Requirements: Node.js 20.9 or newer.

```bash
git clone <repo-url>
cd <repo-folder>
npm install
npm run dev
```

Then open http://localhost:3000.

Other scripts: `npm run build` (production build), `npm run start` (serve the build), `npm run lint`.

## Features

- Shared layout: Navbar and Footer appear on every page, including the 404 page
- Products page (`/`) with a responsive grid of mock products
- Product detail page (`/product/[id]`), with a proper 404 for unknown ids
- Cart in a side panel: item count badge in the Navbar, change quantities, remove items, see the total, and a Checkout button
- Checkout page (`/checkout`) collecting full name, email, and address, validated with Zod
- Success page (`/checkout/success`) shown after a valid submission, and the cart is cleared

## Project structure

```
src/
  app/
    layout.tsx                  Root layout: Providers, Navbar, Footer
    page.tsx                    Products listing
    not-found.tsx               Global 404 page
    product/[id]/page.tsx       Product detail
    checkout/page.tsx           Checkout page
    checkout/success/page.tsx   Order confirmation
  components/
    layout/                     Navbar, Footer
    products/                   ProductCard, AddToCartButton
    cart/                       CartSheet, CartItemRow
    checkout/                   CheckoutForm
    providers/                  Providers (Jotai Provider)
    ui/                         shadcn/ui components
  data/products.ts              Mock product data
  services/products.ts          Functions that read the products
  store/cart.ts                 Jotai atoms for the cart
  lib/schemas/checkout.ts       Zod schema for the checkout form
  types/                        Product and CartItem types
public/products/                Product images
```

## Decisions

**Layouts and Server/Client Components.** The Navbar and Footer live in the root `layout.tsx`, so they appear on every route and persist across navigation instead of being re-imported by each page. Components are Server Components by default, and `"use client"` is pushed down to small leaf components that need state or events (`AddToCartButton`, `CartSheet`, `CartItemRow`, `CheckoutForm`). The Navbar itself stays a Server Component and only renders the client-side `CartSheet`.

**Data layer.** Mock data lives in `data/`, and components never import it directly. They call `services/products.ts` (`getProducts`, `getProductById`), which are async like real data fetching. Swapping in a real API would only mean changing that one file.

**Product pages.** The detail page awaits `params`, calls `notFound()` for unknown ids.

**Cart state with Jotai.** One base atom holds the cart items. The item count and the total are derived atoms, so they can never get out of sync with the items. The actions (add, update quantity, remove, clear) are write-only atoms, which keeps all cart rules in `store/cart.ts` and keeps components simple. Lowering a quantity below 1 removes the item. The app is wrapped in Jotai's `Provider` inside a small client component, so each render gets its own store and state is never shared between server requests. The cart is intentionally not persisted, so it resets on page refresh.

**Cart panel.** Built with the shadcn `Sheet`. Its open state is a local `useState` inside `CartSheet`, because nothing else needs it. Since the layout persists across navigations, the panel is closed explicitly when Checkout is clicked, otherwise it would stay open over the checkout page.

**Checkout form.** React Hook Form with `zodResolver`. The Zod schema is the single source of truth: it validates the input, and the form's TypeScript type is inferred from it with `z.infer`. Native browser validation is turned off (`noValidate`) so the Zod messages are what the user sees. Placing the order is mocked: no request is sent. On a valid submit, the cart is cleared and the user is taken to the success page.


**Images.** Product images are static files in `public/products/`, rendered with `next/image` and a `sizes` attribute so the browser downloads appropriately sized files.

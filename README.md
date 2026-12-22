# Storefront

A responsive React e-commerce storefront built with **Vite**, **React Router**, and the **Context API**, consuming live product data from the **Fake Store API** with **Earthy Tones** styling and Indian Rupee (`₹`) price formatting.

## Live Demo

- **Vercel Deployment:** `https://storefront-three-khaki.vercel.app/`

## Features

- **Product Catalog & Discovery:** Browse products fetched from the Fake Store API, filter by category pills or dropdown, search by title, and sort by price (Low to High / High to Low).
- **Interactive Hero Banner:** Compact-width, tall hero showcase featuring category shortcuts and a **Deal of the Day** spotlight card with quick add-to-cart support.
- **Product Details:** Dedicated product page (`/product/:id`) with full description, ratings, quantity selector, wishlist toggle, and related category items.
- **Shopping Cart & Checkout Flow:** Add items, adjust quantities (`−` / `+`), remove items or clear the cart, view live totals in `₹`, and submit a client-side checkout form with an order confirmation summary.
- **Saved Wishlist:** Bookmark and unbookmark products from cards or product details, and move individual or all saved items into the cart.
- **Persistence & Feedback:** Cart and wishlist items persist in `localStorage` across page reloads, paired with toast notifications and loading/error/404 states.

## Tech Stack

- **Framework & Build Tool:** React, Vite
- **Routing:** React Router (`react-router-dom`)
- **State Management:** React Context API + `localStorage`
- **Styling:** Custom CSS with Earthy Tones design tokens (`#D7CCC8`, `#EFEBE9`, warm brown/clay accents)
- **API & Currency:** Fake Store API (`https://fakestoreapi.com`) formatted in INR (`₹`) via `Intl.NumberFormat("en-IN")`
- **Hosting:** Vercel

## Project Structure

```text
src/
├── context/
│   └── CartContext.jsx
├── components/
│   ├── Navbar.jsx
│   ├── HeroBanner.jsx
│   ├── ProductCard.jsx
│   ├── Toast.jsx
│   ├── Loader.jsx
│   ├── ErrorMessage.jsx
│   └── Footer.jsx
├── pages/
│   ├── Home.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── Wishlist.jsx
│   └── NotFound.jsx
├── utils/
│   └── formatPrice.js
├── App.jsx
├── App.css
└── main.jsx
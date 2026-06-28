# 🛒 E-Commerce Application

> A modern, full-featured e-commerce store built with the Next.js App Router — combining server-side performance with rich client-side interactivity.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Pages & Components](#pages--components)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)

---

## Overview

A production-ready e-commerce application demonstrating modern Next.js patterns. The project uses the **App Router** architecture, separating server and client responsibilities cleanly: server components handle initial data fetching for fast page loads, while client components and TanStack Query manage interactive state and real-time updates.

---

## Features

### 🔐 Authentication
- Email/password registration and login
- **Google OAuth** and **Facebook OAuth** via NextAuth.js
- Middleware-protected routes (Cart, Checkout, Profile)
- Session management with secure cookies

### 🏠 Home Page
- Server-rendered featured products section
- Product categories display (server component)
- "Add to Cart" client components with instant feedback
- TanStack Query for featured products state management

### 📦 Product Listing Page
- Server-side rendering for initial product list
- Sorting and filtering handled server-side for SEO
- "See more / See less" client toggle for product descriptions
- Wishlist functionality via server actions

### 🔍 Product Detail Page
- Full product information with image gallery
- "Add to Cart" with quantity selector (client component)
- TanStack Query for product detail state

### 🛒 Shopping Cart Page
- Cart items display with quantity adjustment
- Item removal with optimistic UI updates
- Server component for totals and shipping options calculation
- TanStack Query for cart state management

### 👤 User Profile Page
- Server-rendered user data fetching
- Editable profile (client component)
- Order history display (server component)
- TanStack Query for profile data management

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| UI Library | React |
| Authentication | NextAuth.js (Auth.js) |
| Server State | React Server Components |
| Client State | TanStack Query (React Query) |
| Styling | CSS Modules / Tailwind CSS |
| OAuth Providers | Google, Facebook |

---

## Architecture

### Server vs Client Component Split

```
Page (Server Component)
├── Fetches initial data on the server
├── Renders static/SEO content
└── Passes data to →
    Client Component
    ├── Handles user interactions
    ├── Manages local state
    └── Uses TanStack Query for sync
```

### Data Flow

```
Server Component (initial load)
    └── Fetch data → Render HTML → Send to browser
                                        ↓
                              Client hydration
                                        ↓
                         TanStack Query takes over
                         (caching, refetching, mutations)
```

---

## Pages & Components

### Page Breakdown

| Page | Type | Key Responsibility |
|---|---|---|
| `/` Home | Server + Client | Featured products, categories, hero |
| `/products` | Server + Client | Listing, filter, sort, pagination |
| `/products/[id]` | Server + Client | Detail view, cart action |
| `/cart` | Server + Client | Items, quantities, totals |
| `/checkout` | Client (protected) | Payment form, order submission |
| `/profile` | Server + Client (protected) | User info, order history |
| `/auth/login` | Client | Email + OAuth sign-in |
| `/auth/register` | Client | Account creation |

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/your-username/ecommerce-app.git
cd ecommerce-app

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

```env
# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Facebook OAuth
FACEBOOK_CLIENT_ID=your_facebook_client_id
FACEBOOK_CLIENT_SECRET=your_facebook_client_secret

# Database (if applicable)
DATABASE_URL=your_database_url
```

---

## Project Structure

```
ecommerce-app/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page (Server Component)
│   ├── products/
│   │   ├── page.tsx              # Product listing (Server Component)
│   │   └── [id]/
│   │       └── page.tsx          # Product detail (Server Component)
│   ├── cart/
│   │   └── page.tsx              # Cart page
│   ├── profile/
│   │   └── page.tsx              # User profile (protected)
│   └── auth/
│       ├── login/
│       └── register/
├── components/
│   ├── server/                   # Server-only components
│   │   ├── ProductList.tsx
│   │   ├── CategoryGrid.tsx
│   │   └── OrderHistory.tsx
│   └── client/                   # Client components
│       ├── AddToCart.tsx
│       ├── CartItems.tsx
│       ├── QuantitySelector.tsx
│       └── ProfileEditor.tsx
├── lib/
│   ├── auth.ts                   # NextAuth config
│   ├── queries/                  # TanStack Query hooks
│   └── actions/                  # Server actions
├── middleware.ts                 # Route protection
└── next.config.ts
```

---

*Built with ❤️ by Ibrahim Abdallah*
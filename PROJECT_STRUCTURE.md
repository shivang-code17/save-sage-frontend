# Crave Save Spices: Project Structure Guide

Welcome to your project! This guide explains what every folder and file does. This project uses **Next.js** (a React framework) for the frontend, and a **FastAPI (Python)** backend.

## 📁 1. The Frontend (`app/` Directory)
In Next.js (App Router), the `app` folder controls **routing** and **pages**. Every folder inside `app` that contains a `page.tsx` file automatically becomes a URL route on your website.

- **`app/page.tsx`**
  This is the Homepage (`http://localhost:3000/`). It contains the Hero section, category grid, and the featured products carousel.

- **`app/layout.tsx`**
  This is the "shell" of your entire website. It wraps every other page. Things like the global font, metadata (title/description for SEO), and basic HTML tags live here. 

- **`app/globals.css`**
  The main CSS file. It contains the Tailwind CSS configuration, custom color variables (like `--spice-red`), and any global styling adjustments.

- **`app/shop/page.tsx`**
  The Shop page route (`http://localhost:3000/shop`). This page displays all products, handles filtering (by category), sorting, and searching.

- **`app/product/[id]/page.tsx`**
  A **Dynamic Route**. The `[id]` folder means this single file handles *any* product URL, like `/product/kashmiri-chilli` or `/product/garam-masala`. It fetches the specific product details from the backend based on the URL.

---

## 🧩 2. Reusable UI (`components/` Directory)
This folder holds all the smaller React components that make up your pages. 

- **`components/ui/`**
  This folder contains basic, reusable "primitive" components (like Buttons, Inputs, Dialogs, Sliders). These were generated using **shadcn/ui**, a library for accessible, styled components.
  
- **`components/navbar.tsx`**
  The top navigation bar that appears on every page.
  
- **`components/product-card.tsx`**
  The individual card showing a product image, title, price, and rating. Used on the homepage and the shop page.
  
- **`components/product-carousel.tsx`**
  The swipable product slider seen on the homepage.
  
- **`components/hero-section.tsx`**
  The big visual header on the homepage with the "Shop Now" button.

---

## 🛠️ 3. Logic & Config (`lib/` and `hooks/`)

- **`lib/api.ts`**
  The "brain" connecting your Next.js frontend to your Python backend. It contains code to fetch products, handle the cart, manage user login (JWT tokens in `localStorage`), and post reviews.

- **`lib/utils.ts`**
  Contains small helper functions, mostly `cn()` which intelligently merges Tailwind CSS classes together for your components.
  
- **`hooks/`**
  Custom React hooks (functions that start with `use...`). These manage stateful logic that can be reused across multiple components without duplicating code.

---

## 🐍 4. The Backend (`backend/` Directory)
This folder holds the standalone Python REST API built with **FastAPI**. It talks to the Supabase database and serves data to the Next.js frontend.

- **`backend/main.py`**
  The entry point of the backend server. It configures CORS (allowing the frontend to talk to the backend) and registers all the routes.
  
- **`backend/config.py`**
  Connects the backend to the Supabase Database and handles authentication using the API keys in your `.env` file.
  
- **`backend/dependencies.py`**
  Contains logic to read and verify the user's login tokens (JWTs) so that only logged-in users can do things like add to cart or checkout.
  
- **`backend/routers/`**
  Instead of putting all API endpoints in one massive file, they are split by feature here:
  - `products.py` (getting product lists)
  - `auth.py` (signup/login)
  - `cart.py` (adding/removing items from the cart)
  - `orders.py` (checkout process)
  - `reviews.py` (submitting ratings)
  
- **`backend/upload_images.py` & `seed.py`**
  Utility scripts to populate your live database and storage bucket with initial dummy data.

---

## 📂 5. Images and Config Files

- **`public/`**
  Any file placed here is directly accessible via a URL. For example, `public/favicon.ico` is served at `http://localhost:3000/favicon.ico`. We used to store images here, but we've moved them to Supabase Storage.
  
- **`.env.local`** (Frontend) & **`backend/.env`** (Backend)
  These files hold secret credentials and environment variables (like the Supabase API keys). **These are never committed to GitHub** for security.
  
- **`next.config.mjs`**
  The configuration file for Next.js. We recently updated this to allow images to be loaded from the external `supabase.co` domain.
  
- **`tailwind.config.ts` & `postcss.config.mjs`**
  These control how Tailwind CSS processes your styling, defines your custom color palette (Spice Red, Turmeric, Earth, etc.), and sets up typography.

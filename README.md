# Acxiom — Event Management System

A web-based event management platform built with Next.js. It has three user roles — Admin, Vendor, and User — each with their own dashboard and set of features.

---

## What it does

- **Users** can browse vendor items (catering, decoration, flowers, lighting), add them to cart, place orders with address and payment details, track order status, manage a guest list, and raise product requests.
- **Vendors** can list their items, manage stock, view and update orders (pending → received → ready → out for delivery → completed), and respond to product requests.
- **Admin** has full control — can approve/block vendors, view all orders and users, manage membership plans (6 month / 1 year / 2 year), and handle the maintenance module (memberships).

---

## Tech Stack

| What | Used |
|------|------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Auth | JWT (jose library), cookie-based sessions |
| Data Storage | JSON files (`data/` folder) |
| Password Hashing | HMAC-SHA256 |

No database — everything is stored in JSON files under `data/`. This keeps it simple for a college project.

---

## Project Structure

```
app/
  login/           — login page
  signup/           — user/vendor signup
  admin-signup/     — admin signup (needs admin key)
  admin/            — admin dashboard, orders, products, users, vendors, requests, maintenance
  vendor/           — vendor dashboard, products (CRUD), orders
  user/             — user dashboard, cart, checkout, orders, guests, vendors list
  api/              — all API routes (auth, products, orders, requests, etc.)
components/
  admin-layout.tsx  — shared layout for admin pages
lib/
  auth.ts           — JWT session handling (sign, verify, getSession)
  db.ts             — read/write JSON files
  types.ts          — TypeScript interfaces
  utils.ts          — password hashing
data/
  users.json        — all user accounts
  products.json     — vendor items
  orders.json       — placed orders
  requests.json     — product requests from users
  memberships.json  — membership records
  guests.json       — guest list entries
middleware.ts       — route protection (redirects unauthenticated users)
```

---

## How to Run

```bash
# install dependencies
npm install

# start dev server
npm run dev
```

Open `http://localhost:3000` in browser.

---

## Demo Logins

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@acxiom.com | admin123 |
| Vendor | vendor@acxiom.com | vendor123 |
| User | user@acxiom.com | user123 |

Admin signup requires the key: `ACXIOM-ADMIN-2024`

---

## Pages & Features

### User Side
- **Dashboard** — welcome page with quick links
- **Vendors** — browse vendors by category, view their items
- **Cart** — add items, adjust quantity, proceed to checkout
- **Checkout** — enter address (state, city, pin), phone, payment method (Cash/UPI)
- **Orders** — view placed orders with status tracking, cancel if pending
- **Guest List** — add/edit/delete guests for events, mark attendance
- **Vendor Requests** — request specific items from vendors

### Vendor Side
- **Dashboard** — overview with stats
- **Products** — add, edit, delete items (name, price, stock, category, description)
- **Orders** — view customer orders, update status step by step
- **Requests** — see product requests from users, mark as reviewed

### Admin Side
- **Dashboard** — system overview
- **Users** — view all registered users
- **Vendors** — approve or block vendor accounts
- **Products** — view all listed items across vendors
- **Orders** — view all orders in the system
- **Requests** — view all product requests
- **Maintenance** — manage memberships (add/update plans for users and vendors)

---

## How Auth Works

1. User logs in → server verifies password hash → creates JWT → sets `auth_token` cookie
2. Middleware reads the cookie on every request and checks the role
3. If no token or wrong role → redirected to login
4. Admin, vendor, user routes are protected separately

---

## Order Flow

```
User places order → status: pending
Vendor accepts → status: received
Vendor prepares → status: ready_for_shipping
Vendor ships → status: out_for_delivery
Vendor delivers → status: completed
```

User can cancel only when status is `pending`.

---

## Currency

All prices are in ₹ (Indian Rupees).

---

## Build for Production

```bash
npm run build
npm start
```

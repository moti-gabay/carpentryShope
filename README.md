# CarpentryStore

A full-stack e-commerce platform for custom wood products and carpentry guides. Users can browse the product catalog, build custom orders by selecting wood types and dimensions, save favorite guides, and pay via PayPal. Admins get a dedicated dashboard for managing users, products, orders, and revenue reports.

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 18, Vite, Redux Toolkit, React Router v6 |
| Styling | Tailwind CSS, DaisyUI, Material-UI (MUI) v5 |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT + Bcrypt |
| Payments | PayPal SDK |
| Email | Nodemailer, EmailJS |
| Validation | Joi (server), React Hook Form (client) |
| Charts | ApexCharts |

---

## Project Structure

```
carpentryStore/
├── client/          # React frontend (Vite)
│   ├── src/
│   │   ├── pages/       # Page components (Home, Cart, Admin, etc.)
│   │   ├── components/  # Reusable UI components
│   │   ├── redux/       # Redux store & slices
│   │   ├── routes/      # React Router configuration
│   │   ├── forms/       # Form components
│   │   ├── auth/        # Auth guards (AuthUser, AuthAdmin)
│   │   └── layouts/     # Layout wrappers
├── server/          # Express backend (main API)
│   ├── app.js
│   ├── routes/      # API route handlers
│   ├── controllers/ # Business logic
│   ├── models/      # Mongoose schemas
│   ├── middlewares/ # JWT auth middleware
│   ├── validations/ # Joi validation schemas
│   ├── config/      # App configuration
│   └── db/          # MongoDB connection
└── api/             # Secondary API server (guides/static data)
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- PayPal developer account (for payments)
- EmailJS account (for client-side emails)
- Gmail / SMTP credentials (for server-side emails)

---

### Environment Variables

**Root `.env`**
```env
PORT=3001
TOKEN_SECRET=your_jwt_secret
MONGO_URI=your_mongodb_connection_string
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_email_password
CLIENT_ID=your_paypal_client_id
SERVICE_ID=your_emailjs_service_id
TEMPLATE_ID=your_emailjs_template_id
PUBLIC_KEY=your_emailjs_public_key
```

**`client/.env`**
```env
VITE_CLIENT_ID=your_paypal_client_id
VITE_SERVICE_ID=your_emailjs_service_id
VITE_TEMPLATE_ID=your_emailjs_template_id
VITE_PUBLIC_KEY=your_emailjs_public_key
```

---

### Installation & Running

**1. Backend (Main Server)**
```bash
cd server
npm install
npm start
# Runs on http://localhost:3001
```

**2. API Server (Guides)**
```bash
cd api
npm install
npm start
# Runs on http://localhost:3003
```

**3. Frontend (React)**
```bash
cd client
npm install
npm run dev      # Development — http://localhost:5173
npm run build    # Production build
npm run preview  # Preview production build
```

---

## API Overview

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/users/signup` | Register a new user |
| POST | `/users/login` | Login and receive JWT |
| GET | `/users/info` | Get current user info |
| POST | `/users/cart` | Add item to cart |
| PUT | `/users/cart` | Update cart item quantity |
| DELETE | `/users/cart` | Remove item from cart |
| POST | `/users/favorite` | Add guide to favorites |
| DELETE | `/users/favorite` | Remove guide from favorites |
| GET | `/products` | List all products |
| GET | `/orders` | List orders (admin) |
| POST | `/orders` | Create a new order |
| PUT | `/orders/:id` | Update order status (admin) |

---

## Features

- **User Auth** — JWT-based registration, login, and protected routes
- **Product Catalog** — Browse wood products with custom dimension pricing (price per cm)
- **Shopping Cart** — Add, update quantity, and remove items
- **Custom Orders** — Select wood type, thickness, and dimensions
- **PayPal Checkout** — Integrated payment flow
- **Order Tracking** — View order status and shipping details
- **Favorites** — Save and manage favorite carpentry guides
- **Email Notifications** — Order confirmations and contact inquiries
- **Admin Dashboard**
  - Manage users, products, and orders
  - Update order statuses
  - View revenue and order reports with charts

---

## Database Models

**User** — `name`, `email`, `password` (hashed), `cart[]`, `favoriteGuides[]`, `role` (user / admin)

**Product** — `name`, `image`, `thickness[]`, `pricePerCm`, `inStock`

**Order** — `userId`, `orderNumber`, `cart[]`, `status`, `price`, `shipping`, `address`, `name`, `email`, `phone`

---

## Scripts

| Directory | Command | Description |
|-----------|---------|-------------|
| `client` | `npm run dev` | Start Vite dev server |
| `client` | `npm run build` | Build for production |
| `client` | `npm run lint` | Run ESLint |
| `server` | `npm start` | Start Express server |
| `api` | `npm start` | Start guides API server |

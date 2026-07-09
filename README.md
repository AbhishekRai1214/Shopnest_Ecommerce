# ShopNest — Full Stack Ecommerce Application

A modern full-stack ecommerce application built with a React frontend and Node.js/Express backend. ShopNest includes catalog browsing, user authentication, shopping cart management, checkout flow, admin product management, order tracking, Razorpay payment integration, analytics dashboard, and cloud image upload support.

## Project Overview

ShopNest is designed as a production-ready ecommerce platform with separate frontend and backend services. The project demonstrates real-world web development skills including:

- Responsive React UI with client-side routing
- Redux state management for cart functionality
- RESTful API design with Express and MongoDB
- Secure user authentication with JWT
- Role-based access control for admin features
- Product image handling via local uploads and Cloudinary fallback
- Razorpay payment order creation and signature verification
- Admin analytics for revenue, orders, products, and users
- Environment-based configuration using `.env`

## Tech Stack

- Frontend: React, React Router, Redux Toolkit, CSS
- Backend: Node.js, Express, MongoDB, Mongoose
- Authentication: JWT, bcryptjs
- File Uploads: Multer
- Cloud Storage: Cloudinary
- Payments: Razorpay
- Email: Nodemailer
- Dev tooling: Nodemon, concurrently

## Key Features

### User Experience

- Browse products on home and shop pages
- View detailed product pages
- Add/remove items from cart
- Update cart item quantities
- Checkout flow with address collection
- Login, register, logout flows
- Profile and order history pages

### Admin Experience

- Admin dashboard showing high-level stats
- Manage products: create, update, delete
- View orders and update order status
- List users and inspect user data
- Upload product images with Cloudinary integration

### Backend Capabilities

- Secure JWT-protected endpoints
- Role-based admin middleware
- Product CRUD APIs
- Order creation and status updates
- Payment order creation and verification
- Analytics endpoint for admin statistics

## Architecture & Directory Structure

```
Ecommerce/
├── backend/                # Node.js API server
│   ├── config/             # DB and cloud configuration
│   ├── controller/         # Business logic for routes
│   ├── middleware/         # Auth and admin guards
│   ├── model/              # Mongoose schemas
│   ├── routes/             # API route definitions
│   ├── uploads/            # Local upload storage
│   ├── utils/              # Email helper utilities
│   ├── .env                # Local environment variables
│   ├── index.js            # Express app entrypoint
│   └── seed.js             # Seed database with initial data
├── frontend/               # React application
│   ├── public/
│   ├── src/
│   │   ├── admin/          # Admin page views
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # Auth and notification contexts
│   │   ├── pages/          # App pages and routes
│   │   ├── redux/          # Cart state management
│   │   └── styles/         # CSS files
│   ├── package.json
│   └── README.md           # CRA default readme
└── package.json            # Root scripts for running full stack
```

## API Endpoints

### Auth

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token
- `POST /api/auth/logout` - Logout current user session
- `GET /api/auth/users` - Get list of users (admin only)

### Products

- `GET /api/products` - Fetch all products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create new product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders

- `POST /api/orders` - Create a new order (authenticated)
- `GET /api/orders` - Get orders for admin
- `GET /api/orders/myorders` - Get current user orders
- `PUT /api/orders/:id/status` - Update order status (admin only)

### Payments

- `POST /api/payment/order` - Create Razorpay order
- `POST /api/payment/verify` - Verify Razorpay payment signature

### Analytics

- `GET /api/analytics` - Admin stats for revenue, orders, products, users

## Frontend Routes

- `/` — Home
- `/shop` — Shop product listing
- `/product/:id` — Product detail
- `/cart` — Shopping cart
- `/checkout` — Checkout page
- `/login` — Login page
- `/register` — Register page
- `/profile` — User profile
- `/ordersuccess` — Order success page
- `/admin` — Admin dashboard
- `/admin/add-product` — Add product page
- `/admin/products` — Product administration
- `/admin/edit-product/:id` — Edit product
- `/admin/orders` — Admin order management
- `/admin/users` — Admin user management

## Setup and Installation

### 1. Clone the repository

```bash
git clone <repo-url>
cd Ecommerce
```

### 2. Install dependencies

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 3. Create environment variables

Create a `.env` file inside `backend/` with the following values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/shopnest-mern
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
GMAIL_USER=your_email@example.com
GMAIL_PASS=your_email_password
```

### 4. Seed initial data (optional)

```bash
npm run seed --prefix backend
```

### 5. Run the application

```bash
npm run dev
```

This runs both backend and frontend concurrently.

## Deployment Notes

- Use production-ready MongoDB and Razorpay credentials.
- Keep `.env` secrets out of source control by using `.gitignore`.
- Configure frontend to use the correct API origin in production.
- Build the frontend with `npm run build --prefix frontend` before deployment.

## Interview Highlights

### What this project demonstrates

- Full-stack application architecture with separate frontend and backend
- Authentication and role-based authorization
- Payment integration and secure verification
- Cloudinary image uploads with local fallback handling
- Admin analytics and resource management
- State management with Redux Toolkit in a real ecommerce flow

### Why it is a strong portfolio project

- Covers end-to-end ecommerce features from browsing to checkout
- Uses modern JavaScript and production-oriented tooling
- Demonstrates backend API design, database modeling, and security best practices
- Includes admin workflows and analytics for business-level insight

## Next Improvements

- Add user order history and invoice export
- Implement product search, filtering, and pagination
- Add unit and integration tests
- Add checkout payment UI and order confirmation emails
- Improve responsive design and mobile UX

## License

This project is open source and available for further enhancement.

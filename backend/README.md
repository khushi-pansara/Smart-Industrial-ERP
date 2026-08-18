# Smart Industrial ERP — Backend API

Clean, maintainable, and robust Node.js / Express backend for Smart Industrial ERP.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Start the Backend Server
```bash
npm start
```
> **Note**: The backend automatically attempts to connect to local MongoDB (`mongodb://localhost:27017/smart-industrial-erp`). If local MongoDB is not running, it automatically starts an **in-memory MongoDB server** via `mongodb-memory-server` out-of-the-box!

### 3. Default Credentials & Seed Data
The database is automatically seeded when hitting `POST /api/seed`.

- **Admin Login**: `admin`
- **Password**: `Admin@123`
- **Role**: `Admin`
- **Company Code**: `CPPL0104`

---

## 🛠️ Tech Stack & Architecture

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens) + bcryptjs password hashing
- **Security**: Helmet, CORS, centralized error handling
- **File Uploads**: Multer (stored in `/uploads`)

### Directory Structure
```
backend/
├── src/
│   ├── config/
│   │   └── db.js                 # MongoDB connection & MemoryServer fallback
│   ├── controllers/
│   │   ├── authController.js     # Login, Register, Forgot Password, Me
│   │   ├── dashboardController.js# Live KPI stats & recent orders
│   │   ├── orderController.js    # Order CRUD, search, filter, pagination
│   │   ├── productController.js  # Product Master CRUD
│   │   ├── customerController.js # Customer autocomplete & management
│   │   ├── productionOrderController.js # Production orders & lifecycle
│   │   ├── dispatchController.js # Dispatch & delivery tracking
│   │   ├── machineController.js  # Machine status & workload
│   │   └── seedController.js     # Dev database seeder
│   ├── middleware/
│   │   ├── auth.js               # Protect (JWT) & Restrict (Roles)
│   │   └── errorHandler.js       # Centralized error normalizer
│   ├── models/
│   │   ├── User.js               # User accounts
│   │   ├── AccessRequest.js      # Pending registrations
│   │   ├── Customer.js           # Client records
│   │   ├── Product.js            # Product master
│   │   ├── Order.js              # Sales orders with line items & GST
│   │   ├── ProductionOrder.js    # Manufacturing orders
│   │   ├── Dispatch.js           # Logistics & POD records
│   │   ├── Machine.js            # Factory machines
│   │   └── Counter.js            # Atomic sequence auto-increment
│   ├── routes/                   # Express routes
│   └── utils/
│       ├── generateToken.js      # JWT signing helper
│       └── generateSequenceNo.js # Auto-increment ORD/PROD/DSP numbers
├── .env.example                  # Environment variable template
├── .env                          # Local dev config
├── package.json
└── README.md
```

---

## 📡 API Endpoints Summary

### Authentication (`/api/auth`)
- `POST /api/auth/login` — Authenticate and receive JWT
- `POST /api/auth/register` — Submit access request (with photo upload)
- `POST /api/auth/forgot-password` — Password reset instructions
- `GET /api/auth/me` — Get current authenticated user profile

### Dashboard (`/api/dashboard`)
- `GET /api/dashboard/stats` — Aggregate KPI stats, turnover, status distributions
- `GET /api/dashboard/recent-orders` — Get top 5 recent orders

### Orders (`/api/orders`)
- `GET /api/orders` — List orders (supports `page`, `limit`, `search`, `status`, `priority`)
- `GET /api/orders/stats` — Status breakdown metrics
- `POST /api/orders` — Create new order (Confirmed or Draft)
- `GET /api/orders/:id` — Get single order details
- `PUT /api/orders/:id` — Update order status/details
- `DELETE /api/orders/:id` — Soft-delete / cancel order

### Products (`/api/products`)
- `GET /api/products` — List Product Master
- `POST /api/products` — Add product to master
- `DELETE /api/products/:id` — Delete product

### Production (`/api/production-orders`)
- `GET /api/production-orders` — List active production orders
- `GET /api/production-orders/stats` — Production summary metrics
- `POST /api/production-orders` — Link new production order to sales order
- `PUT /api/production-orders/:id` — Update progress/status

### Dispatches (`/api/dispatches`)
- `GET /api/dispatches` — List shipments
- `GET /api/dispatches/ready-orders` — List orders ready for dispatch
- `POST /api/dispatches` — Create dispatch record
- `PUT /api/dispatches/:id` — Update delivery / POD status

### Machines (`/api/machines`)
- `GET /api/machines` — List all factory machines & load
- `PUT /api/machines/:id` — Update machine status

### Database Seeder (`/api/seed`)
- `POST /api/seed` — Seed development database with sample records

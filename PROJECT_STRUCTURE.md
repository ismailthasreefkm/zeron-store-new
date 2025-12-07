# Project Structure

## Directory Layout

```
softkeys/
├── prisma/
│   ├── schema.prisma          # Database schema definition
│   ├── seed.ts                # Original seed script (Prisma-based)
│   └── seed-simple.ts         # Simple seed script (SQL-based) ✅ USE THIS
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── register/
│   │   │   │   │   └── route.ts       # POST /api/auth/register
│   │   │   │   ├── login/
│   │   │   │   │   └── route.ts       # POST /api/auth/login
│   │   │   │   ├── verify/
│   │   │   │   │   └── route.ts       # POST /api/auth/verify
│   │   │   │   └── profile/
│   │   │   │       └── route.ts       # GET /api/auth/profile
│   │   │   │
│   │   │   ├── products/
│   │   │   │   ├── route.ts           # GET /api/products, POST /api/products
│   │   │   │   └── [id]/
│   │   │   │       └── route.ts       # GET, PUT, DELETE /api/products/:id
│   │   │   │
│   │   │   └── orders/
│   │   │       └── route.ts           # POST, GET /api/orders
│   │   │
│   │   ├── pages/
│   │   │   ├── page.tsx               # Home page (with 4 categories)
│   │   │   ├── about/page.tsx         # About page
│   │   │   ├── contact/page.tsx       # Contact page
│   │   │   ├── products/page.tsx      # Products listing
│   │   │   ├── product/[id]/page.tsx  # Product detail
│   │   │   ├── cart/page.tsx          # Shopping cart
│   │   │   ├── checkout/page.tsx      # Checkout form
│   │   │   ├── login/page.tsx         # Login form
│   │   │   ├── register/page.tsx      # Registration form
│   │   │   ├── dashboard/page.tsx     # User dashboard
│   │   │   ├── success/page.tsx       # Order success
│   │   │   │
│   │   ├── components/
│   │   │   ├── Header.tsx             # Navigation header with marquee
│   │   │   ├── Footer.tsx             # Footer component
│   │   │   └── PageLoader.tsx         # Loading animation
│   │   │
│   │   ├── layout.tsx                 # Root layout with Header, Footer, Loader
│   │   ├── globals.css                # Global Tailwind styles
│   │
│   ├── lib/
│   │   ├── prisma.ts                  # Prisma client singleton ✅ NEW
│   │   └── auth.ts                    # Authentication utilities ✅ NEW
│   │       ├── hashPassword()         # Bcrypt password hashing
│   │       ├── comparePassword()      # Password verification
│   │       ├── generateToken()        # JWT token generation
│   │       ├── verifyToken()          # Token verification
│   │       ├── authenticateRequest()  # Middleware for protected routes
│   │       ├── validatePassword()     # Password strength validation
│   │       └── validateEmail()        # Email format validation
│
├── public/                            # Static assets
│
├── .env                              # Environment variables
├── .env.example                      # Example env file
├── .gitignore                        # Git ignore rules
│
├── package.json                      # Dependencies & scripts
├── tsconfig.json                     # TypeScript config
├── next.config.ts                    # Next.js config
├── tailwind.config.ts                # Tailwind CSS config
├── postcss.config.mjs                # PostCSS config
├── prisma.config.ts                  # Prisma config
│
├── API_DOCUMENTATION.md              # Complete API reference ✅ NEW
├── BACKEND_SETUP.md                  # Backend setup guide ✅ NEW
├── DATABASE_SETUP.md                 # Database setup instructions
├── PROJECT_STRUCTURE.md              # This file
└── README.md                         # Project overview
```

---

## Architecture Overview

### Frontend Layer
- **Framework:** Next.js 16 with App Router
- **Styling:** Tailwind CSS v4
- **Components:** React 19
- **State Management:** (To be added - Context/Redux/Zustand)
- **HTTP Client:** (To be added - fetch/axios)

### Backend Layer
- **Framework:** Next.js API Routes (Server-side)
- **Database:** MySQL via Prisma ORM
- **Authentication:** JWT tokens + bcrypt
- **Validation:** Built-in request validation

### Database Layer
- **Database:** MySQL (via WAMP)
- **ORM:** Prisma v7.1.0
- **Driver:** mysql2

---

## API Routes Overview

### Authentication Routes
```
POST   /api/auth/register      Register new user
POST   /api/auth/login         Login user
POST   /api/auth/verify        Verify JWT token
GET    /api/auth/profile       Get user profile (protected)
```

### Product Routes
```
GET    /api/products           Get all products (with filters)
GET    /api/products/:id       Get product details
POST   /api/products           Create product (admin)
PUT    /api/products/:id       Update product (admin)
DELETE /api/products/:id       Delete product (admin)
```

### Order Routes
```
POST   /api/orders             Create order
GET    /api/orders             Get orders (by email)
```

---

## Data Models

### User Model
```typescript
{
  id: string (UUID)
  email: string (unique)
  firstName: string
  lastName: string
  password: string (hashed with bcrypt)
  createdAt: DateTime
  updatedAt: DateTime
  orders: Order[]
}
```

### Product Model
```typescript
{
  id: string (UUID)
  name: string
  description: string
  category: string
  image: string (default: placeholder URL)
  price: number
  originalPrice?: number
  discount: number (0-100)
  stock: number
  isActive: boolean
  createdAt: DateTime
  updatedAt: DateTime
  orderItems: OrderItem[]
}
```

### Order Model
```typescript
{
  id: string (UUID)
  userId?: string (Foreign Key)
  userEmail: string
  firstName: string
  lastName: string
  address: string
  city: string
  state: string
  zipCode: string
  paymentMethod: string ('cod' | 'online')
  paymentStatus: string ('pending' | 'paid' | 'failed')
  orderStatus: string ('pending' | 'processing' | 'completed' | 'cancelled')
  totalAmount: number
  createdAt: DateTime
  updatedAt: DateTime
  user?: User
  orderItems: OrderItem[]
  licenses: License[]
}
```

### License Model
```typescript
{
  id: string (UUID)
  orderId: string (Foreign Key)
  productName: string
  licenseKey: string (unique, auto-generated)
  activatedAt?: DateTime
  expiresAt?: DateTime
  status: string ('active' | 'expired' | 'revoked')
  createdAt: DateTime
  order: Order
}
```

---

## Authentication Flow

```
User Registration
  ├─ POST /api/auth/register
  ├─ Validate input (email, passwords, strength)
  ├─ Check if user exists
  ├─ Hash password with bcrypt
  ├─ Create user in database
  └─ Generate JWT token → Return token to client

User Login
  ├─ POST /api/auth/login
  ├─ Find user by email
  ├─ Compare password with hash
  ├─ Generate JWT token
  └─ Return token to client

Protected Route Access
  ├─ Client sends: Authorization: Bearer <token>
  ├─ Server extracts and verifies token
  ├─ If valid: Return protected data
  └─ If invalid: Return 401 Unauthorized
```

---

## File Purposes

### Core Utilities
- **src/lib/prisma.ts** - Singleton Prisma client for database access
- **src/lib/auth.ts** - All authentication utilities (JWT, bcrypt, validation)

### API Routes
- **src/app/api/auth/** - User authentication endpoints
- **src/app/api/products/** - Product management endpoints
- **src/app/api/orders/** - Order processing endpoints

### Pages (Frontend)
- **src/app/page.tsx** - Homepage with 4 product categories
- **src/app/login/page.tsx** - User login form
- **src/app/register/page.tsx** - User registration form
- **src/app/products/page.tsx** - Products listing page
- **src/app/product/[id]/page.tsx** - Product detail page
- **src/app/checkout/page.tsx** - Checkout form
- **src/app/dashboard/page.tsx** - User profile/orders

### Components
- **src/components/Header.tsx** - Navigation with marquee banner
- **src/components/Footer.tsx** - Site footer
- **src/components/PageLoader.tsx** - Page transition loader

### Configuration
- **prisma/schema.prisma** - Database schema
- **tailwind.config.ts** - Tailwind CSS configuration
- **tsconfig.json** - TypeScript configuration
- **next.config.ts** - Next.js configuration

---

## Key Dependencies

### Production
- **next** - React framework
- **react** & **react-dom** - UI library
- **tailwindcss** - Utility CSS framework
- **@prisma/client** - ORM client
- **prisma** - ORM CLI
- **mysql2** - MySQL driver
- **jsonwebtoken** - JWT handling
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables

### Development
- **typescript** - Type safety
- **tsx** - TypeScript executor
- **@types/** - Type definitions
- **eslint** - Code linting

---

## Environment Variables

Required in `.env`:
```env
DATABASE_URL=mysql://user:pass@localhost:3306/licensestore
JWT_SECRET=your-secret-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=licensestore
```

---

## Commands Summary

```bash
# Development
npm run dev              Start dev server (http://localhost:3000)

# Building
npm run build            Build for production
npm run start            Start production server

# Database
npm run db:generate      Regenerate Prisma Client
npm run db:push          Push schema to database
npm run db:seed-simple   Seed database with products
npm run db:studio        Open Prisma Studio GUI

# Code Quality
npm run lint             Run ESLint
```

---

## Authentication Headers

For protected endpoints, send JWT token:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Token obtained from:
- `/api/auth/register` - Returns token on successful registration
- `/api/auth/login` - Returns token on successful login

Token expires after 7 days. User must log in again to get new token.

---

## Security Implementation

✅ Password hashing with bcrypt (10 salt rounds)
✅ JWT tokens with 7-day expiration
✅ Input validation on all endpoints
✅ Email format validation
✅ Password strength requirements
✅ Protected routes with token verification
✅ Environment variables for secrets
✅ Unique constraints on email and license keys

---

**Next Step:** Start integrating these APIs with frontend components!

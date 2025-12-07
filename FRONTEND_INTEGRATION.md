# Frontend Integration Guide

## ✅ What's Been Completed

### 1. HTTP Client Utility (`src/lib/api.ts`)
- ✅ Created API client with request/response handling
- ✅ Automatic token injection in headers
- ✅ Methods: `apiGet`, `apiPost`, `apiPut`, `apiDelete`
- ✅ Pre-built methods for auth, products, and orders
- ✅ Token storage and retrieval from localStorage

### 2. Auth Context (`src/context/AuthContext.tsx`)
- ✅ Global state management for user and authentication
- ✅ Hooks: `useAuth()`
- ✅ Functions: `login()`, `register()`, `logout()`, `checkAuth()`
- ✅ Automatic token verification on app load
- ✅ User data persistence

### 3. Layout Integration (`src/app/layout.tsx`)
- ✅ Wrapped with `<AuthProvider>`
- ✅ All pages now have access to auth context

### 4. Login Page Integration (`src/app/login/page.tsx`)
- ✅ Connected to `/api/auth/login`
- ✅ Error message display
- ✅ Automatic redirect to dashboard on success
- ✅ Loading state management

### 5. Register Page Integration (`src/app/register/page.tsx`)
- ✅ Connected to `/api/auth/register`
- ✅ Error message display
- ✅ Terms validation
- ✅ Auto-login after registration
- ✅ Redirect to dashboard

---

## 🎯 Next Steps (Ready to Implement)

### Homepage - Fetch Products from Database

Update `src/app/page.tsx`:

```typescript
'use client';

import { useState, useEffect } from 'react';
import { productsApi } from '@/lib/api';
import Link from 'next/link';

export default function HomePage() {
  const [products, setProducts] = useState({
    pc: [],
    gaming: [],
    ps5: [],
    xbox: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const [pc, gaming, ps5, xbox] = await Promise.all([
        productsApi.getAll({ category: 'PC Software' }),
        productsApi.getAll({ category: 'Gaming' }),
        productsApi.getAll({ category: 'PS5' }),
        productsApi.getAll({ category: 'Xbox' })
      ]);

      setProducts({
        pc: pc.data || [],
        gaming: gaming.data || [],
        ps5: ps5.data || [],
        xbox: xbox.data || []
      });
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  // Render products using fetched data instead of hardcoded arrays
  // Use: {products.pc.map(product => <ProductCard product={product} />)}
}
```

### Products Page - Add Filtering

```typescript
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { productsApi } from '@/lib/api';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const category = searchParams.get('category');
  const search = searchParams.get('search');

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await productsApi.getAll({ category, search });
      setProducts(response.data || []);
      setLoading(false);
    };

    fetchProducts();
  }, [category, search]);

  return (
    // Render products from API
  );
}
```

### Product Detail Page

```typescript
'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { productsApi } from '@/lib/api';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      const response = await productsApi.getById(id as string);
      setProduct(response.data);
      setLoading(false);
    };

    fetchProduct();
  }, [id]);

  // Display product details and add to cart
}
```

### Shopping Cart State Management

Create `src/context/CartContext.tsx`:

```typescript
'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface CartItem {
  product: any;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  total: number;
  addItem: (product: any, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  updateQuantity: (productId: string, quantity: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (product: any, quantity: number) => {
    setItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeItem = (productId: string) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => setItems([]);

  const updateQuantity = (productId: string, quantity: number) => {
    setItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ items, total, addItem, removeItem, clearCart, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
```

### Checkout Page Integration

```typescript
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { ordersApi } from '@/lib/api';

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, total } = useCart();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const orderData = {
      userEmail: formData.get('email'),
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      address: formData.get('address'),
      city: formData.get('city'),
      state: formData.get('state'),
      zipCode: formData.get('zipCode'),
      paymentMethod: formData.get('paymentMethod'),
      items: items.map(item => ({
        productId: item.product.id,
        quantity: item.quantity
      }))
    };

    const response = await ordersApi.create(orderData);

    if (response.success) {
      // Clear cart and redirect to success page
      router.push(`/success?orderId=${response.data.id}`);
    } else {
      alert('Order creation failed: ' + response.error);
      setLoading(false);
    }
  };

  // Render checkout form
}
```

### Dashboard with User Profile & Orders

```typescript
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { authApi } from '@/lib/api';

export default function DashboardPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const response = await authApi.profile();
      setProfile(response.data);
      setLoading(false);
    };

    fetchProfile();
  }, []);

  // Display user info and orders
  if (!user) {
    return <div>Please login first</div>;
  }

  return (
    <div>
      <h1>Welcome, {user.firstName}!</h1>
      {/* Show orders from profile.orders */}
      {/* Show license keys for each order */}
    </div>
  );
}
```

### Protected Routes Middleware

Create `src/middleware.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server';

const protectedRoutes = ['/dashboard', '/checkout', '/account'];

export function middleware(request: NextRequest) {
  const token = request.cookies.get('authToken')?.value;
  const pathname = request.nextUrl.pathname;

  // Check if route is protected
  if (protectedRoutes.some(route => pathname.startsWith(route))) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
```

---

## 📋 Integration Checklist

### Phase 1: Product Display
- [ ] Update Homepage to fetch from API
- [ ] Update Products page with filtering
- [ ] Update Product Detail page
- [ ] Add images from database

### Phase 2: Cart & Checkout
- [ ] Create CartContext
- [ ] Add to Cart functionality
- [ ] Integrate Checkout with API
- [ ] Order creation and license generation

### Phase 3: User Features
- [ ] Integrate Dashboard with user profile
- [ ] Display user orders and licenses
- [ ] Add protected routes middleware
- [ ] Profile edit functionality

### Phase 4: Polish
- [ ] Error handling throughout
- [ ] Loading states
- [ ] Success messages
- [ ] Mobile testing

---

## 🔗 API Integration Points

| Page | API Endpoint | Method | Action |
|------|--------------|--------|--------|
| Login | `/api/auth/login` | POST | Sign in |
| Register | `/api/auth/register` | POST | Create account |
| Homepage | `/api/products?category=X` | GET | Fetch products |
| Products | `/api/products?search=X&category=Y` | GET | Filter products |
| Product Detail | `/api/products/:id` | GET | Get details |
| Checkout | `/api/orders` | POST | Create order |
| Dashboard | `/api/auth/profile` | GET | Get user & orders |

---

## 🚀 Running & Testing

```bash
# Start server
npm run dev

# Test login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"Pass123"}'

# Test products fetch
curl http://localhost:3000/api/products?category=PC%20Software
```

---

## 💡 Key Points

1. **TokenStorage**: JWT tokens stored in `localStorage` automatically by `api.ts`
2. **Auth Context**: Provides `useAuth()` hook for all components
3. **Automatic Token**: All API requests include token in headers
4. **Error Handling**: Display errors to users on all forms
5. **Loading States**: Show loading indicators during requests
6. **Redirects**: Use `useRouter().push()` for navigation after actions
7. **Cart State**: Maintain cart using CartContext until checkout

---

## 🎓 Component Usage Examples

### Using Auth
```typescript
const { user, login, logout, isAuthenticated } = useAuth();
```

### Using API
```typescript
const response = await productsApi.getAll({ category: 'PC Software' });
const { success, data, error } = response;
```

### Using Cart
```typescript
const { items, total, addItem, removeItem } = useCart();
```

---

**All authentication and database connectivity is ready!** You can now focus on updating the UI components to use these APIs.

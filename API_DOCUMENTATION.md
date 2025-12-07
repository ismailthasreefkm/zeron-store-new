# API Documentation

## Base URL
`http://localhost:3000/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### 1. User Registration
- **URL:** `/auth/register`
- **Method:** `POST`
- **Auth Required:** No
- **Request Body:**
```json
{
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "Password123",
  "confirmPassword": "Password123"
}
```
- **Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "jwt-token-here"
  }
}
```

**Password Requirements:**
- Minimum 6 characters
- At least one uppercase letter
- At least one number

---

#### 2. User Login
- **URL:** `/auth/login`
- **Method:** `POST`
- **Auth Required:** No
- **Request Body:**
```json
{
  "email": "user@example.com",
  "password": "Password123"
}
```
- **Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "jwt-token-here"
  }
}
```

---

#### 3. Verify Token
- **URL:** `/auth/verify`
- **Method:** `POST`
- **Auth Required:** Yes
- **Request Body:** None
- **Response (200):**
```json
{
  "success": true,
  "message": "Token is valid",
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

---

#### 4. Get User Profile
- **URL:** `/auth/profile`
- **Method:** `GET`
- **Auth Required:** Yes
- **Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "orders": [
      {
        "id": "uuid",
        "userEmail": "user@example.com",
        "totalAmount": 129.99,
        "orderStatus": "completed",
        "orderItems": [...],
        "licenses": [...]
      }
    ]
  }
}
```

---

### Products

#### 1. Get All Products
- **URL:** `/products`
- **Method:** `GET`
- **Auth Required:** No
- **Query Parameters:**
  - `category` (optional): Filter by category (e.g., "PC Software", "Gaming", "PS5", "Xbox")
  - `search` (optional): Search by product name or description
- **Examples:**
  - `/products` - Get all products
  - `/products?category=PC%20Software` - Get PC software products
  - `/products?search=windows` - Search for "windows"
  - `/products?category=Gaming&search=steam` - Combined filters

- **Response (200):**
```json
{
  "success": true,
  "count": 6,
  "data": [
    {
      "id": "uuid",
      "name": "Windows 11 Home",
      "description": "Genuine Windows 11 Home License Key",
      "category": "PC Software",
      "image": "https://via.placeholder.com/300x200",
      "price": 129.99,
      "originalPrice": 149.99,
      "discount": 13,
      "stock": 100,
      "isActive": true,
      "createdAt": "2025-12-07T...",
      "updatedAt": "2025-12-07T..."
    }
  ]
}
```

---

#### 2. Get Product by ID
- **URL:** `/products/:id`
- **Method:** `GET`
- **Auth Required:** No
- **Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "Windows 11 Home",
    "description": "Genuine Windows 11 Home License Key",
    "category": "PC Software",
    "image": "https://via.placeholder.com/300x200",
    "price": 129.99,
    "originalPrice": 149.99,
    "discount": 13,
    "stock": 100,
    "isActive": true,
    "orderItems": [...]
  }
}
```

---

#### 3. Create Product (Admin)
- **URL:** `/products`
- **Method:** `POST`
- **Auth Required:** No (add authentication checks as needed)
- **Request Body:**
```json
{
  "name": "New Software",
  "description": "Product description",
  "category": "PC Software",
  "price": 99.99,
  "originalPrice": 129.99,
  "discount": 23,
  "stock": 50,
  "image": "https://example.com/image.jpg"
}
```
- **Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "New Software",
    ...
  }
}
```

---

#### 4. Update Product
- **URL:** `/products/:id`
- **Method:** `PUT`
- **Auth Required:** No (add authentication checks as needed)
- **Request Body:** Any fields to update
- **Response (200):** Updated product object

---

#### 5. Delete Product
- **URL:** `/products/:id`
- **Method:** `DELETE`
- **Auth Required:** No (add authentication checks as needed)
- **Response (200):**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

### Orders

#### 1. Create Order
- **URL:** `/orders`
- **Method:** `POST`
- **Auth Required:** No (but recommended)
- **Request Body:**
```json
{
  "userEmail": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "paymentMethod": "cod",
  "items": [
    {
      "productId": "uuid",
      "quantity": 1
    }
  ]
}
```
- **Response (201):**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "id": "uuid",
    "userEmail": "user@example.com",
    "totalAmount": 129.99,
    "paymentStatus": "pending",
    "orderStatus": "processing",
    "orderItems": [...],
    "licenses": [
      {
        "id": "uuid",
        "productName": "Windows 11 Home",
        "licenseKey": "WIN-A8K7G2M9-LBXYZ123",
        "status": "active"
      }
    ]
  }
}
```

---

#### 2. Get Orders by Email
- **URL:** `/orders?email=user@example.com`
- **Method:** `GET`
- **Auth Required:** No
- **Query Parameters:**
  - `email` (required): User's email address
- **Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": "uuid",
      "userEmail": "user@example.com",
      "totalAmount": 129.99,
      "orderStatus": "completed",
      "orderItems": [...],
      "licenses": [...]
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "All fields are required"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Missing authentication token"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Product not found"
}
```

### 409 Conflict
```json
{
  "success": false,
  "error": "Email already registered"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Failed to fetch products"
}
```

---

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "password": "Password123",
    "confirmPassword": "Password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }'
```

### Get Products
```bash
curl http://localhost:3000/api/products
curl http://localhost:3000/api/products?category=PC%20Software
```

### Create Order
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userEmail": "test@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "paymentMethod": "cod",
    "items": [
      {
        "productId": "product-uuid-here",
        "quantity": 1
      }
    ]
  }'
```

### Get User Profile (with token)
```bash
curl http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer your-jwt-token-here"
```

---

## Categories

Available product categories:
- `PC Software` - Windows, Office, Adobe, etc.
- `Gaming` - Steam, Discord, Xbox Game Pass, EA Play
- `PS5` - PlayStation games and services
- `Xbox` - Xbox games and services

---

## Token Expiration

JWT tokens expire after 7 days. Users will need to log in again to get a new token.

---

## Notes

- All timestamps are in ISO 8601 format
- Prices are in USD
- License keys are auto-generated upon order creation
- Images default to placeholder if not provided

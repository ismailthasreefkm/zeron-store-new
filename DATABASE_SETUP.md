# Database Setup Guide

## Prerequisites
- MySQL Server installed on your machine
- Node.js and npm installed

## Step 1: Configure Database Connection

Edit the `.env` file in the root directory:

```env
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"
```

**Example configurations:**

For local MySQL with password:
```env
DATABASE_URL="mysql://root:your_password@localhost:3306/licensestore"
```

For local MySQL without password:
```env
DATABASE_URL="mysql://root:@localhost:3306/licensestore"
```

## Step 2: Create Database

Open MySQL command line or MySQL Workbench and run:

```sql
CREATE DATABASE licensestore;
```

## Step 3: Push Schema to Database

This command will create all tables in your MySQL database:

```bash
npm run db:push
```

## Step 4: Seed Database with Sample Data

Populate the database with sample products:

```bash
npm run db:seed
```

This will add:
- 18 products across 4 categories (PC Software, Gaming, PS5, Xbox)
- Sample data for testing

## Step 5: Verify Setup

You can use Prisma Studio to view your database:

```bash
npm run db:studio
```

This will open a web interface at `http://localhost:5555` where you can browse and edit data.

## Database Schema

### Tables Created:

1. **users** - Customer accounts
   - id, email, firstName, lastName, password, createdAt, updatedAt

2. **products** - Software products/licenses
   - id, name, description, category, price, originalPrice, discount, stock, isActive, createdAt, updatedAt

3. **orders** - Customer orders
   - id, userId, userEmail, firstName, lastName, address, city, state, zipCode, paymentMethod, paymentStatus, orderStatus, totalAmount, createdAt, updatedAt

4. **order_items** - Items in each order
   - id, orderId, productId, quantity, price, createdAt

5. **licenses** - Generated license keys
   - id, orderId, productName, licenseKey, activatedAt, expiresAt, status, createdAt

## API Endpoints

### Products
- `GET /api/products` - Get all products
  - Query params: `?category=PC Software&search=windows`
  
- `POST /api/products` - Create product (admin)
  ```json
  {
    "name": "Product Name",
    "description": "Description",
    "category": "PC Software",
    "price": 99.99,
    "originalPrice": 129.99,
    "discount": 23,
    "stock": 100
  }
  ```

### Orders
- `POST /api/orders` - Create order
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
      { "productId": "uuid-here", "quantity": 1 }
    ]
  }
  ```

- `GET /api/orders?email=user@example.com` - Get user orders

## Troubleshooting

### Connection Issues
- Ensure MySQL server is running
- Verify credentials in `.env` file
- Check if database `licensestore` exists

### Permission Issues
```sql
GRANT ALL PRIVILEGES ON licensestore.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
```

### Reset Database
```bash
# Drop and recreate database
mysql -u root -p
DROP DATABASE licensestore;
CREATE DATABASE licensestore;
```

Then run:
```bash
npm run db:push
npm run db:seed
```

## Development Commands

- `npm run db:generate` - Generate Prisma Client
- `npm run db:push` - Push schema changes to database
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio (database GUI)

## Production Notes

For production deployment:
1. Use environment variables for `DATABASE_URL`
2. Set up proper MySQL user with limited permissions
3. Enable SSL for database connections
4. Consider using connection pooling
5. Regularly backup your database

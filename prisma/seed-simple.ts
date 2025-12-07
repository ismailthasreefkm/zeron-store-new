import 'dotenv/config';
import mysql from 'mysql2/promise';
import { randomUUID } from 'crypto';

async function main() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'licensestore',
  });

  console.log('🌱 Starting database seed...');

  try {
    // Clear existing data
    await connection.execute('DELETE FROM licenses');
    await connection.execute('DELETE FROM order_items');
    await connection.execute('DELETE FROM orders');
    await connection.execute('DELETE FROM products');
    await connection.execute('DELETE FROM users');
    console.log('✅ Cleared existing data');

    // Insert Products
    const products = [
      // PC Software
      ['Windows 11 Home', 'Genuine Windows 11 Home License Key - Perfect for home users', 'PC Software', 129.99, 149.99, 13, 100, 1],
      ['Windows 11 Pro', 'Genuine Windows 11 Pro License Key - Professional Edition', 'PC Software', 199.99, 229.99, 13, 100, 1],
      ['Office 2021 Home & Student', 'Complete Office Suite with Word, Excel, PowerPoint', 'PC Software', 149.99, 179.99, 17, 100, 1],
      ['Office 2021 Professional', 'Professional Office Suite with all apps including Outlook, Access', 'PC Software', 249.99, 299.99, 17, 100, 1],
      ['Adobe Photoshop 2024', 'Industry-leading photo editing software', 'PC Software', 209.99, 249.99, 16, 50, 1],
      ['Adobe Creative Cloud All Apps', 'Complete creative suite with all Adobe apps', 'PC Software', 54.99, 79.99, 31, 50, 1],
      
      // Gaming Software
      ['Steam Wallet $50', 'Digital Gaming Gift Card for Steam', 'Gaming', 50.00, 50.00, 0, 200, 1],
      ['Discord Nitro 1 Year', 'Premium Discord features for 12 months', 'Gaming', 99.99, 119.99, 17, 150, 1],
      ['Xbox Game Pass Ultimate', '3 Months subscription to Xbox Game Pass', 'Gaming', 44.99, 54.99, 18, 100, 1],
      ['EA Play Pro', 'Annual subscription to EA Play Pro', 'Gaming', 99.99, 119.99, 17, 75, 1],
      
      // PS5 Software
      ['PS Plus Premium', '12 Months PlayStation Plus Premium subscription', 'PS5', 119.99, 139.99, 14, 100, 1],
      ['PSN Gift Card $50', 'PlayStation Network Gift Card', 'PS5', 50.00, 50.00, 0, 200, 1],
      ['Spider-Man 2 Digital', 'Full game download for PS5', 'PS5', 59.99, 69.99, 14, 50, 1],
      ['God of War Ragnarök', 'Digital Edition for PS5', 'PS5', 54.99, 69.99, 21, 50, 1],
      
      // Xbox Software
      ['Xbox Live Gold 12M', 'Annual Xbox Live Gold membership', 'Xbox', 59.99, 69.99, 14, 100, 1],
      ['Xbox Gift Card $50', 'Digital Xbox gift card', 'Xbox', 50.00, 50.00, 0, 200, 1],
      ['Forza Horizon 5', 'Digital download for Xbox', 'Xbox', 49.99, 59.99, 17, 60, 1],
      ['Halo Infinite', 'Campaign Edition for Xbox', 'Xbox', 44.99, 59.99, 25, 60, 1],
    ];

    for (const product of products) {
      const id = randomUUID();
      await connection.execute(
        `INSERT INTO products 
        (id, name, description, category, price, originalPrice, discount, stock, isActive, createdAt, updatedAt) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [id, ...product]
      );
    }

    console.log(`✅ Created ${products.length} products`);
    console.log('🎉 Database seed completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

main();

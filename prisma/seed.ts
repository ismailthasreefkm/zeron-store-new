import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data
  await prisma.license.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  console.log('✅ Cleared existing data');

  // Seed Products
  const products = await prisma.product.createMany({
    data: [
      // PC Software
      {
        name: 'Windows 11 Home',
        description: 'Genuine Windows 11 Home License Key - Perfect for home users',
        category: 'PC Software',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=200&fit=crop',
        price: 129.99,
        originalPrice: 149.99,
        discount: 13,
        stock: 100,
      },
      {
        name: 'Windows 11 Pro',
        description: 'Genuine Windows 11 Pro License Key - Professional Edition',
        category: 'PC Software',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=200&fit=crop',
        price: 199.99,
        originalPrice: 229.99,
        discount: 13,
        stock: 100,
      },
      {
        name: 'Office 2021 Home & Student',
        description: 'Complete Office Suite with Word, Excel, PowerPoint',
        category: 'PC Software',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=300&h=200&fit=crop',
        price: 149.99,
        originalPrice: 179.99,
        discount: 17,
        stock: 100,
      },
      {
        name: 'Office 2021 Professional',
        description: 'Professional Office Suite with all apps including Outlook, Access',
        category: 'PC Software',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=300&h=200&fit=crop',
        price: 249.99,
        originalPrice: 299.99,
        discount: 17,
        stock: 100,
      },
      {
        name: 'Adobe Photoshop 2024',
        description: 'Industry-leading photo editing software',
        category: 'PC Software',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop',
        price: 209.99,
        originalPrice: 249.99,
        discount: 16,
        stock: 50,
      },
      {
        name: 'Adobe Creative Cloud All Apps',
        description: 'Complete creative suite with all Adobe apps',
        category: 'PC Software',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop',
        price: 54.99,
        originalPrice: 79.99,
        discount: 31,
        stock: 50,
      },

      // Gaming Software
      {
        name: 'Steam Wallet $50',
        description: 'Digital Gaming Gift Card for Steam',
        category: 'Gaming',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=300&h=200&fit=crop',
        price: 50.00,
        originalPrice: 50.00,
        discount: 0,
        stock: 200,
      },
      {
        name: 'Discord Nitro 1 Year',
        description: 'Premium Discord features for 12 months',
        category: 'Gaming',
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8e28f5d6?w=300&h=200&fit=crop',
        price: 99.99,
        originalPrice: 119.99,
        discount: 17,
        stock: 150,
      },
      {
        name: 'Xbox Game Pass Ultimate',
        description: '3 Months subscription to Xbox Game Pass',
        category: 'Gaming',
        image: 'https://images.unsplash.com/photo-1538481143235-a1d33e36f5f0?w=300&h=200&fit=crop',
        price: 44.99,
        originalPrice: 54.99,
        discount: 18,
        stock: 100,
      },
      {
        name: 'EA Play Pro',
        description: 'Annual subscription to EA Play Pro',
        category: 'Gaming',
        image: 'https://images.unsplash.com/photo-1538481143235-a1d33e36f5f0?w=300&h=200&fit=crop',
        price: 99.99,
        originalPrice: 119.99,
        discount: 17,
        stock: 75,
      },

      // PS5 Software
      {
        name: 'PS Plus Premium',
        description: '12 Months PlayStation Plus Premium subscription',
        category: 'PS5',
        image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=300&h=200&fit=crop',
        price: 119.99,
        originalPrice: 139.99,
        discount: 14,
        stock: 100,
      },
      {
        name: 'PSN Gift Card $50',
        description: 'PlayStation Network Gift Card',
        category: 'PS5',
        image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=300&h=200&fit=crop',
        price: 50.00,
        originalPrice: 50.00,
        discount: 0,
        stock: 200,
      },
      {
        name: 'Spider-Man 2 Digital',
        description: 'Full game download for PS5',
        category: 'PS5',
        image: 'https://images.unsplash.com/photo-1538481143235-a1d33e36f5f0?w=300&h=200&fit=crop',
        price: 59.99,
        originalPrice: 69.99,
        discount: 14,
        stock: 50,
      },
      {
        name: 'God of War Ragnarök',
        description: 'Digital Edition for PS5',
        category: 'PS5',
        image: 'https://images.unsplash.com/photo-1538481143235-a1d33e36f5f0?w=300&h=200&fit=crop',
        price: 54.99,
        originalPrice: 69.99,
        discount: 21,
        stock: 50,
      },

      // Xbox Software
      {
        name: 'Xbox Live Gold 12M',
        description: 'Annual Xbox Live Gold membership',
        category: 'Xbox',
        image: 'https://images.unsplash.com/photo-1538481143235-a1d33e36f5f0?w=300&h=200&fit=crop',
        price: 59.99,
        originalPrice: 69.99,
        discount: 14,
        stock: 100,
      },
      {
        name: 'Xbox Gift Card $50',
        description: 'Digital Xbox gift card',
        category: 'Xbox',
        image: 'https://images.unsplash.com/photo-1538481143235-a1d33e36f5f0?w=300&h=200&fit=crop',
        price: 50.00,
        originalPrice: 50.00,
        discount: 0,
        stock: 200,
      },
      {
        name: 'Forza Horizon 5',
        description: 'Digital download for Xbox',
        category: 'Xbox',
        image: 'https://images.unsplash.com/photo-1538481143235-a1d33e36f5f0?w=300&h=200&fit=crop',
        price: 49.99,
        originalPrice: 59.99,
        discount: 17,
        stock: 60,
      },
      {
        name: 'Halo Infinite',
        description: 'Campaign Edition for Xbox',
        category: 'Xbox',
        image: 'https://images.unsplash.com/photo-1538481143235-a1d33e36f5f0?w=300&h=200&fit=crop',
        price: 44.99,
        originalPrice: 59.99,
        discount: 25,
        stock: 60,
      },
    ],
  });

  console.log(`✅ Created ${products.count} products`);

  console.log('🎉 Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

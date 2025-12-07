import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// Generate a random license key
function generateLicenseKey(productName: string): string {
  const prefix = productName.substring(0, 3).toUpperCase();
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  const timestamp = Date.now().toString(36).toUpperCase();
  return `${prefix}-${random}-${timestamp}`;
}

// POST /api/orders - Create a new order
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      userEmail,
      firstName,
      lastName,
      address,
      city,
      state,
      zipCode,
      paymentMethod,
      items, // Array of { productId, quantity }
    } = body;

    // Validation
    if (!userEmail || !firstName || !lastName || !address || !city || !state || !zipCode || !paymentMethod || !items || items.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Fetch products to calculate total
    const productIds = items.map((item: any) => item.productId);
    const products = await prisma.product.findMany({
      where: {
        id: { in: productIds },
        isActive: true,
      },
    });

    if (products.length !== productIds.length) {
      return NextResponse.json(
        { success: false, error: 'Some products not found or inactive' },
        { status: 400 }
      );
    }

    // Calculate total
    let totalAmount = 0;
    const orderItemsData = items.map((item: any) => {
      const product = products.find((p: any) => p.id === item.productId);
      if (!product) throw new Error('Product not found');
      
      const itemTotal = product.price * (item.quantity || 1);
      totalAmount += itemTotal;

      return {
        productId: product.id,
        quantity: item.quantity || 1,
        price: product.price,
      };
    });

    // Try to find user by email to link the order
    let userId = null;
    try {
      const user = await prisma.user.findUnique({
        where: { email: userEmail }
      });
      if (user) {
        userId = user.id;
      }
    } catch (error) {
      console.log('Could not link order to user:', error);
    }

    // Create order with items and licenses
    const order = await prisma.order.create({
      data: {
        userId, // Link to user if found
        userEmail,
        firstName,
        lastName,
        address,
        city,
        state,
        zipCode,
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
        orderStatus: 'processing',
        totalAmount,
        orderItems: {
          create: orderItemsData,
        },
        licenses: {
          create: items.flatMap((item: any) => {
            const product = products.find((p: any) => p.id === item.productId);
            return Array.from({ length: item.quantity || 1 }).map(() => ({
              productName: product!.name,
              licenseKey: generateLicenseKey(product!.name),
              status: 'active',
            }));
          }),
        },
      },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        licenses: true,
      },
    });

    return NextResponse.json({
      success: true,
      data: order,
      message: 'Order created successfully',
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

// GET /api/orders - Get orders by email
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json(
        { success: false, error: 'Email parameter required' },
        { status: 400 }
      );
    }

    const orders = await prisma.order.findMany({
      where: { userEmail: email },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        licenses: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      success: true,
      data: orders,
      count: orders.length
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

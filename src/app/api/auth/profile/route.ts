import { NextRequest, NextResponse } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Order, OrderItem, Product, License } from "@prisma/client";

export async function GET(request: NextRequest) {
  const authResult = await authenticateRequest(request);

  // If authentication failed, authResult is a NextResponse with error
  if (authResult instanceof NextResponse) {
    return authResult;
  }

  const payload = authResult;

  try {
    // Fetch user
    const user = await prisma.user.findUnique({
      where: { id: payload.id }
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found" },
        { status: 404 }
      );
    }

    // Fetch user's orders and licenses by email
    const orders = await prisma.order.findMany({
      where: { userEmail: user.email },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Fetch order items and licenses for each order
    const ordersWithDetails = await Promise.all(orders.map(async (order: Order) => {
      // Fetch order items with product details
      const orderItems = await prisma.orderItem.findMany({
        where: { orderId: order.id }
      });

      // Fetch product details for each order item
      const orderItemsWithProducts = await Promise.all(orderItems.map(async (item: OrderItem) => {
        const product = await prisma.product.findUnique({
          where: { id: item.productId }
        });
        return {
          ...item,
          product
        };
      }));

      // Fetch licenses for this order
      const licenses = await prisma.license.findMany({
        where: { orderId: order.id }
      });

      return {
        ...order,
        orderItems: orderItemsWithProducts,
        licenses
      };
    }));

    // Return user profile with orders and licenses
    return NextResponse.json(
      {
        success: true,
        data: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
          orders: ordersWithDetails,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Profile fetch error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch profile" },
      { status: 500 }
    );
  }
}
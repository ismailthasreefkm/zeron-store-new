import { NextRequest, NextResponse } from "next/server";
import { authenticateRequest } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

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
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
        licenses: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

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
          orders: orders.map((order: any) => ({
            id: order.id,
            totalAmount: order.totalAmount,
            orderStatus: order.orderStatus,
            paymentStatus: order.paymentStatus,
            createdAt: order.createdAt,
            orderItems: order.orderItems,
            licenses: order.licenses.map((license: any) => ({
              id: license.id,
              licenseKey: license.licenseKey,
              productName: license.productName,
              status: license.status,
              createdAt: license.createdAt,
            })),
          })),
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

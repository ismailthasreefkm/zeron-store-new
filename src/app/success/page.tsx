"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ordersApi, authApi } from "@/lib/api";
import { Icon } from "@/lib/icons";
import { Suspense } from 'react';

// Separate component for the main content that uses useSearchParams
function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch user profile to get email
        const profileResponse = await authApi.profile();
        if (profileResponse.success && profileResponse.data) {
          setUser(profileResponse.data);
          
          // Fetch orders for this user
          const ordersResponse = await ordersApi.getByEmail(profileResponse.data.email);
          if (ordersResponse.success && ordersResponse.data) {
            // Find the specific order by ID if provided, otherwise use the most recent order
            let foundOrder = null;
            if (orderId) {
              foundOrder = ordersResponse.data.find((o: any) => o.id === orderId);
            } else {
              // Get the most recent order
              foundOrder = ordersResponse.data.sort((a: any, b: any) => 
                new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
              )[0];
            }
            
            if (foundOrder) {
              setOrder(foundOrder);
            }
          }
        }
      } catch (error) {
        console.error("Failed to fetch order details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [orderId]);

  if (loading) {
    return (
      <div className="bg-[#f8f9fa] py-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1fea75] mx-auto mb-4"></div>
          <p className="text-[#012533]">Loading order details...</p>
        </div>
      </div>
    );
  }

  // Calculate tax (assuming 8% tax rate)
  const taxRate = 0.08;
  const subtotal = order?.totalAmount ? order.totalAmount / (1 + taxRate) : 0;
  const taxAmount = order?.totalAmount ? order.totalAmount - subtotal : 0;

  return (
    <div className="bg-[#f8f9fa] py-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <div className="w-20 h-20 bg-[#1fea75] rounded-full flex items-center justify-center mx-auto mb-6">
              <Icon name="checkCircle" className="text-white" size="2x" />
            </div>
            
            <h1 className="text-3xl font-bold text-[#012533] mb-4">Order Placed Successfully!</h1>
            
            <p className="text-[#012533] mb-6">
              Thank you for your purchase. Your order <span className="font-bold">#{order?.id || 'N/A'}</span> has been confirmed.
            </p>
            
            <div className="bg-[#1fea75] bg-opacity-10 border-l-4 border-[#1fea75] p-4 mb-8">
              <div className="flex">
                <div className="flex-shrink-0">
                  <Icon name="envelope" className="h-5 w-5 text-[#1fea75]" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-[#012533]">
                    <strong>Email Sent:</strong> We've sent a confirmation email to <span className="font-medium">{user?.email || 'your email address'}</span> with your order details.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-[#012533] mb-2">Payment Method</h3>
                <p className="text-[#012533]">
                  <Icon name="creditCard" className="text-[#1fea75] mr-2 inline" />
                  {order?.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}
                </p>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-[#012533] mb-2">Next Steps</h3>
                <p className="text-[#012533]">
                  <Icon name="clock" className="text-[#1fea75] mr-2 inline" />
                  License key will be emailed within 1 hour
                </p>
              </div>
            </div>
            
            <div className="mb-8">
              <h3 className="font-bold text-[#012533] mb-4">Order Summary</h3>
              <div className="border border-gray-200 rounded-lg p-4 text-left">
                {order?.orderItems?.map((item: any, index: number) => (
                  <div key={index} className="flex justify-between mb-2">
                    <span className="text-[#012533]">{item.product?.name || 'Product'} × {item.quantity}</span>
                    <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="flex justify-between mb-2">
                  <span className="text-[#012533]">Tax</span>
                  <span className="font-medium">${taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-2 mt-2">
                  <span className="font-bold text-[#012533]">Total Paid</span>
                  <span className="font-bold text-[#012533]">${order?.totalAmount?.toFixed(2) || '0.00'}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                href="/" 
                className="bg-[#1fea75] text-[#012533] px-6 py-3 rounded-lg font-semibold hover:bg-[#18c860] transition"
              >
                Continue Shopping
              </Link>
              <Link 
                href="/dashboard" 
                className="border border-[#012533] text-[#012533] px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                View Order Details
              </Link>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <h3 className="font-bold text-[#012533] mb-4">What Happens Next?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-[#1fea75] bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="clock" className="h-6 w-6 text-[#1fea75]" />
                </div>
                <h4 className="font-bold text-[#012533] mb-2">Processing</h4>
                <p className="text-[#012533] text-sm">We're preparing your license key</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-[#1fea75] bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="envelope" className="h-6 w-6 text-[#1fea75]" />
                </div>
                <h4 className="font-bold text-[#012533] mb-2">Email Delivery</h4>
                <p className="text-[#012533] text-sm">License key sent to your inbox</p>
              </div>
              
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-[#1fea75] bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Icon name="check" className="h-6 w-6 text-[#1fea75]" />
                </div>
                <h4 className="font-bold text-[#012533] mb-2">Activation</h4>
                <p className="text-[#012533] text-sm">Activate your software</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main component with Suspense wrapper
export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className="bg-[#f8f9fa] py-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1fea75] mx-auto mb-4"></div>
          <p className="text-[#012533]">Loading order details...</p>
        </div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
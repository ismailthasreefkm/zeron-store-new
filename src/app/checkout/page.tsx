"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { ordersApi } from "@/lib/api";
import { Icon } from "@/lib/icons";
import Footer from "@/components/Footer";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCart();
  const { user } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
  });
  
  const cartItems = items;
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const shipping = 0;
  const total = subtotal + tax + shipping;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsProcessing(true);

    // Validate form
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.address || !formData.city || !formData.state || !formData.zipCode) {
      setError("Please fill in all fields");
      setIsProcessing(false);
      return;
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty");
      setIsProcessing(false);
      return;
    }

    try {
      const orderData = {
        userEmail: formData.email,
        firstName: formData.firstName,
        lastName: formData.lastName,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zipCode: formData.zipCode,
        paymentMethod: paymentMethod,
        items: cartItems.map(item => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      const response = await ordersApi.create(orderData);

      if (response.success) {
        clearCart();
        router.push(`/success?orderId=${response.data?.id}`);
      } else {
        setError(response.error || "Failed to create order");
        setIsProcessing(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="bg-gray-50 py-8 min-h-screen">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-6">Please add items to your cart before checking out.</p>
          <Link href="/products" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-6 md:py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="text-xs md:text-sm mb-4 md:mb-6 overflow-x-auto">
          <ol className="list-none p-0 inline-flex whitespace-nowrap">
            <li className="flex items-center">
              <Link href="/" className="text-blue-600 hover:underline">Home</Link>
              <svg className="fill-current w-3 h-3 mx-1.5 md:mx-3 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/>
              </svg>
            </li>
            <li className="flex items-center">
              <Link href="/cart" className="text-blue-600 hover:underline">Cart</Link>
              <svg className="fill-current w-3 h-3 mx-1.5 md:mx-3 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/>
              </svg>
            </li>
            <li className="flex items-center">
              <span className="text-gray-500">Checkout</span>
            </li>
          </ol>
        </nav>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Order Summary */}
          <div className="lg:w-1/3 order-2 lg:order-1">
            <div className="bg-white rounded-lg md:rounded-xl shadow-md p-4 md:p-6 mb-4 md:mb-6 sticky top-20 lg:top-24">
              <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
              
              <div className="border-b border-gray-200 pb-4 mb-4 max-h-96 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-start mb-4 gap-2 md:gap-4">
                    <div className="bg-gray-200 border-2 border-dashed rounded w-12 md:w-16 h-12 md:h-16 flex items-center justify-center flex-shrink-0">
                      <div className="bg-gray-300 border-2 border-dashed rounded w-6 md:w-8 h-6 md:h-8" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-800 text-sm md:text-base">{item.name}</h3>
                      <p className="text-gray-600 text-xs md:text-sm">License Key - Digital Delivery</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="font-bold text-gray-800 text-sm md:text-base">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-1.5 md:space-y-2 mb-4 text-sm md:text-base">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-800 font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-800 font-medium">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600 font-medium">FREE</span>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-4 flex justify-between">
                <span className="font-bold text-gray-800 text-base md:text-lg">Total</span>
                <span className="font-bold text-blue-600 text-base md:text-lg">${total.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="bg-white rounded-lg md:rounded-xl shadow-md p-4 md:p-6 hidden md:block">
              <h3 className="font-bold text-gray-800 mb-2 md:mb-3 text-sm md:text-base">Need Help?</h3>
              <p className="text-gray-600 text-xs md:text-sm mb-3 md:mb-4">Our support team is available 24/7 to assist you.</p>
              <button className="w-full border border-blue-600 text-blue-600 py-2 md:py-2.5 rounded-lg hover:bg-blue-50 transition text-sm md:text-base font-medium">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 mr-1 md:mr-2 inline" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Contact Support
              </button>
            </div>
          </div>
          
          {/* Checkout Form */}
          <div className="lg:w-2/3 order-1 lg:order-2">
            <div className="bg-white rounded-lg md:rounded-xl shadow-md p-4 md:p-6 mb-4 md:mb-6">
              <h2 className="text-lg md:text-xl font-bold text-[#012533] mb-4 md:mb-6">Billing Information</h2>
              
              <form onSubmit={handleSubmit}>
                {error && (
                  <div className="mb-4 md:mb-6 bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 mb-4 md:mb-6">
                  <div>
                    <label className="block text-gray-700 text-sm mb-1.5 md:mb-2" htmlFor="firstName">First Name</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 md:px-4 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] text-sm md:text-base text-[#012533]" 
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm mb-1.5 md:mb-2" htmlFor="lastName">Last Name</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 md:px-4 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] text-sm md:text-base text-[#012533]" 
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div className="mb-4 md:mb-6">
                  <label className="block text-gray-700 text-sm mb-1.5 md:mb-2" htmlFor="email">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 md:px-4 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] text-sm md:text-base text-[#012533]" 
                    placeholder="john.doe@example.com"
                  />
                  <p className="text-gray-500 text-xs md:text-sm mt-1">We'll send your license key to this email</p>
                </div>
                
                <div className="mb-4 md:mb-6">
                  <label className="block text-gray-700 text-sm mb-1.5 md:mb-2" htmlFor="address">Address</label>
                  <input 
                    type="text" 
                    id="address" 
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 md:px-4 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] text-sm md:text-base text-[#012533]" 
                    placeholder="123 Main Street"
                  />
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6 mb-4 md:mb-6">
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-gray-700 text-sm mb-1.5 md:mb-2" htmlFor="city">City</label>
                    <input 
                      type="text" 
                      id="city" 
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 md:px-4 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] text-sm md:text-base text-[#012533]" 
                      placeholder="New York"
                    />
                  </div>
                  <div className="col-span-1">
                    <label className="block text-gray-700 text-sm mb-1.5 md:mb-2" htmlFor="state">State</label>
                    <select 
                      id="state" 
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 md:px-4 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] text-sm md:text-base text-[#012533]"
                    >
                      <option value="">Select</option>
                      <option value="NY">NY</option>
                      <option value="CA">CA</option>
                      <option value="TX">TX</option>
                      <option value="FL">FL</option>
                    </select>
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-gray-700 text-sm mb-1.5 md:mb-2" htmlFor="zipCode">ZIP Code</label>
                    <input 
                      type="text" 
                      id="zipCode" 
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 md:px-4 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] text-sm md:text-base text-[#012533]" 
                      placeholder="10001"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mb-4 md:mb-6">
                  <h2 className="text-lg md:text-xl font-bold text-[#012533] mb-4 md:mb-6">Payment Method</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-6">
                    <div 
                      className={`border-2 rounded-lg p-3 md:p-4 cursor-pointer transition ${
                        paymentMethod === "cod" ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-blue-300"
                      }`}
                      onClick={() => setPaymentMethod("cod")}
                    >
                      <div className="flex items-center">
                        <input 
                          type="radio" 
                          id="cod" 
                          name="payment" 
                          className="h-4 w-4 text-blue-600" 
                          checked={paymentMethod === "cod"}
                          onChange={() => setPaymentMethod("cod")}
                        />
                        <label htmlFor="cod" className="ml-2 md:ml-3 flex items-center cursor-pointer">
                          <Icon name="dollar" className="text-green-600 mr-1.5 md:mr-2" size="lg" />
                          <span className="font-medium text-gray-800 text-sm md:text-base">Cash on Delivery</span>
                        </label>
                      </div>
                      <p className="text-gray-600 text-xs md:text-sm mt-2 ml-6 md:ml-7">Pay when you receive</p>
                    </div>
                    
                    <div 
                      className={`border-2 rounded-lg p-3 md:p-4 cursor-pointer transition ${
                        paymentMethod === "online" ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-blue-300"
                      }`}
                      onClick={() => setPaymentMethod("online")}
                    >
                      <div className="flex items-center">
                        <input 
                          type="radio" 
                          id="online" 
                          name="payment" 
                          className="h-4 w-4 text-blue-600" 
                          checked={paymentMethod === "online"}
                          onChange={() => setPaymentMethod("online")}
                        />
                        <label htmlFor="online" className="ml-2 md:ml-3 flex items-center cursor-pointer">
                          <Icon name="creditCard" className="text-blue-600 mr-1.5 md:mr-2" size="lg" />
                          <span className="font-medium text-gray-800 text-sm md:text-base">Online Payment</span>
                        </label>
                      </div>
                      <p className="text-gray-600 text-xs md:text-sm mt-2 ml-6 md:ml-7">Credit/Debit Card</p>
                    </div>
                  </div>
                  
                  {/* Credit Card Form (Shown when online payment is selected) */}
                  {paymentMethod === "online" && (
                    <div className="mt-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="md:col-span-2">
                          <label className="block text-gray-700 mb-2" htmlFor="cardNumber">Card Number</label>
                          <input 
                            type="text" 
                            id="cardNumber" 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] text-[#012533]" 
                            placeholder="1234 5678 9012 3456"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-gray-700 mb-2" htmlFor="expiry">Expiry Date</label>
                          <input 
                            type="text" 
                            id="expiry" 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] text-[#012533]" 
                            placeholder="MM/YY"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-gray-700 mb-2" htmlFor="cvv">CVV</label>
                          <input 
                            type="text" 
                            id="cvv" 
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] text-[#012533]" 
                            placeholder="123"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Order Review */}
                <div className="mb-4 md:mb-6">
                  <h2 className="text-lg md:text-xl font-bold text-[#012533] mb-4 md:mb-6">Review Your Order</h2>
                  
                  <div className="flex items-start mb-4">
                    <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex items-center justify-center mr-4">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{cartItems[0].name}</h3>
                      <p className="text-gray-600 text-sm mb-2">License Key - Digital Delivery</p>
                      <p className="text-gray-600 text-sm">You'll receive your license key via email within 1 hour of purchase.</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-800">${cartItems[0].price.toFixed(2)}</p>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-blue-700">
                          <strong>Delivery Notice:</strong> This is a digital product. After successful payment, your license key will be sent to your email address.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Place Order Button */}
                <button 
                  type="submit"
                  disabled={isProcessing}
                  className="block w-full bg-[#1fea75] text-[#012533] py-4 rounded-lg font-bold text-lg hover:bg-[#18c860] transition text-center disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Icon name="lock" />
                  {isProcessing ? "Processing..." : `Place Order - $${total.toFixed(2)}`}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

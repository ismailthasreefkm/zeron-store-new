"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";
import { Icon } from "@/lib/icons";
import Avatar from "boring-avatars";

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Redirect if not authenticated
    if (!isAuthenticated && !loading) {
      router.push("/login");
      return;
    }

    // Fetch user profile with orders
    const fetchProfile = async () => {
      try {
        const response = await authApi.profile();
        if (response.success && response.data) {
          setProfile(response.data);
        } else {
          setError(response.error || "Failed to load profile");
        }
      } catch (err) {
        setError("Failed to fetch profile");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isAuthenticated, router, loading]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !profile || error) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-xl shadow-lg">
          <p className="text-red-600 mb-4">Error: {error || "Not authenticated"}</p>
          <Link href="/login" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (orderStatus: string, paymentStatus: string) => {
    if (paymentStatus === 'paid' || orderStatus === 'completed') return 'bg-green-100 text-green-800';
    if (orderStatus === 'processing') return 'bg-blue-100 text-blue-800';
    if (orderStatus === 'cancelled') return 'bg-red-100 text-red-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  const orders = profile.orders || [];
  const licenses = profile.orders?.flatMap((order: any) => order.licenses || []) || [];
  const totalSpent = orders.reduce((sum: number, order: any) => sum + (order.totalAmount || 0), 0);
  const memberSince = new Date(profile.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold">Welcome Back, {profile?.firstName || "User"}! 👋</h1>
            <p className="text-blue-100 mt-2">Manage your account and licenses</p>
          </div>
          <button onClick={handleLogout} className="bg-white text-blue-600 px-6 py-2 rounded-lg font-bold hover:bg-gray-100 transition">
            Logout
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl mb-2"><Icon name="box" /></div>
            <p className="text-gray-600 text-sm">Total Orders</p>
            <p className="text-3xl font-bold text-[#012533]">{orders.length}</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl mb-2"><Icon name="dollar" /></div>
            <p className="text-gray-600 text-sm">Total Spent</p>
            <p className="text-3xl font-bold text-[#012533]">${totalSpent.toFixed(2)}</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl mb-2"><Icon name="lock" /></div>
            <p className="text-gray-600 text-sm">Active Licenses</p>
            <p className="text-3xl font-bold text-[#012533]">{licenses.length}</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="text-3xl mb-2"><Icon name="star" /></div>
            <p className="text-gray-600 text-sm">Member Since</p>
            <p className="text-lg font-bold text-[#012533]">{new Date(profile?.createdAt).toLocaleDateString("en-US", { month: "short", year: "2-digit" })}</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Orders */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#012533]">Recent Orders</h2>
                <Link href="/products" className="text-blue-600 hover:text-blue-800 font-medium">
                  Browse Products →
                </Link>
              </div>

              <div className="space-y-4">
                {orders.map((order: any) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    <div className="flex-1">
                      <h3 className="font-bold text-[#012533]">{order.orderItems?.[0]?.product?.name || 'Unknown Product'}</h3>
                      <p className="text-gray-500 text-sm">Order ID: {order.id}</p>
                      <p className="text-gray-500 text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#012533] mb-2">${order.totalAmount.toFixed(2)}</p>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusColor(order.orderStatus, order.paymentStatus)}`}>
                        {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* License Keys */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-[#012533] mb-6">Your License Keys</h2>

              {licenses.length === 0 ? (
                <p className="text-gray-600 text-center py-8">No license keys yet. Start shopping to get access to your licenses!</p>
              ) : (
                <div className="space-y-4">
                  {licenses.map((license: any, index: number) => (
                  <div key={license.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-[#012533]">{license.productName}</h3>
                        <p className="text-gray-600 text-sm mt-1">License Key:</p>
                      </div>
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-bold">
                        Copy
                      </button>
                    </div>
                    <div className="bg-gray-100 p-3 rounded font-mono text-sm text-gray-700 mb-3 select-all">
                      {license.licenseKey}
                    </div>
                    <div className="flex gap-6 text-sm text-gray-600">
                      <div>
                        <span className="text-gray-500">Purchased:</span> {new Date(license.createdAt).toLocaleDateString()}
                      </div>
                      <div>
                        <span className="text-gray-500">Status:</span> {license.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Profile Card */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-[#012533] mb-6">Account Details</h2>

              <div className="space-y-4">
                <div className="flex items-center">
                  <Avatar
                    size={48}
                    name={profile?.firstName || "User"}
                    variant="beam"
                    colors={["#0055FF", "#00AAFF", "#00FFAA", "#FFAA00", "#FF5500"]}
                  />
                  <div className="ml-4">
                    <p className="font-bold text-[#012533]">{profile?.firstName} {profile?.lastName}</p>
                    <p className="text-gray-500 text-sm">{profile?.email}</p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-gray-600 text-sm mb-2">Member since</p>
                  <p className="font-bold text-[#012533]">{memberSince}</p>
                </div>

                <button className="w-full mt-4 border-2 border-blue-600 text-blue-600 py-2 rounded-lg font-bold hover:bg-blue-50 transition">
                  Edit Profile
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-[#012533] mb-6">Quick Actions</h2>

              <div className="space-y-3">
                <Link 
                  href="/products" 
                  className="block w-full bg-blue-600 text-white py-2 rounded-lg text-center font-bold hover:bg-blue-700 transition"
                >
                  <Icon name="cart" className="mr-2" /> Shop Now
                </Link>
                <button className="w-full border-2 border-gray-300 text-gray-700 py-2 rounded-lg font-bold hover:bg-gray-50 transition">
                  Download Invoice
                </button>
                <button className="w-full border-2 border-gray-300 text-gray-700 py-2 rounded-lg font-bold hover:bg-gray-50 transition">
                  Settings
                </button>
                <button className="w-full border-2 border-gray-300 text-gray-700 py-2 rounded-lg font-bold hover:bg-gray-50 transition">
                  <Icon name="envelope" className="mr-2" /> Contact Support
                </button>
              </div>
            </div>

            {/* Rewards Card */}
            <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl p-8 border-2 border-blue-200">
              <h3 className="text-xl font-bold text-[#012533] mb-2">🎁 Loyalty Rewards</h3>
              <p className="text-gray-600 text-sm mb-4">Earn points with every purchase and unlock exclusive benefits!</p>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-700 font-semibold">Points Balance</span>
                  <span className="text-gray-800 font-bold">2,450 pts</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{width: "61%"}}></div>
                </div>
              </div>
              
              <p className="text-xs text-gray-600">Next reward tier: 4,000 pts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
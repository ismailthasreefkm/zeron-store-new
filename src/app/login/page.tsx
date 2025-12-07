"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Icon } from "@/lib/icons";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading: authLoading } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      // Redirect to dashboard
      router.push("/dashboard");
    } else {
      setError(result.error || "Login failed");
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#012533] min-h-screen flex items-center justify-center py-6 md:py-12 px-3 md:px-4">
      <div className="w-full max-w-md">
        {/* Form Card */}
        <div className="bg-white rounded-xl md:rounded-2xl shadow-lg md:shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-[#012533] text-white p-6 md:p-8 text-center">
            <div className="flex justify-center mb-3">
              <div className="bg-[#1fea75] rounded-full p-3">
                <Icon name="lock" className="h-8 w-8 text-[#012533]" />
              </div>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">Welcome Back</h1>
            <p className="text-gray-300 mt-1 md:mt-2 text-sm md:text-base">Sign in to your account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-4 md:space-y-6">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-gray-700 font-semibold mb-1.5 md:mb-2 text-sm md:text-base">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <Icon name="envelope" className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] outline-none transition text-sm md:text-base text-gray-900"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-gray-700 font-semibold mb-1.5 md:mb-2 text-sm md:text-base">
                Password
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <Icon name="lock" className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-12 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] outline-none transition text-sm md:text-base text-gray-900"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs md:text-sm">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="h-4 w-4 text-[#1fea75] focus:ring-[#1fea75] border-gray-300 rounded cursor-pointer"
                />
                <span className="ml-2 text-gray-600">Remember me</span>
              </label>
              <Link href="#" className="text-[#1fea75] hover:text-[#012533] font-medium">
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || authLoading}
              className="w-full bg-[#1fea75] text-[#012533] py-2.5 md:py-3 rounded-lg font-bold hover:bg-[#18c860] transition disabled:opacity-50 text-sm md:text-base"
            >
              {isLoading || authLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <Icon name="spinner" className="h-4 w-4 animate-spin" />
                  Signing in...
                </div>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="px-6 md:px-8 py-3 md:py-4 bg-gray-50 border-t border-gray-200">
            <p className="text-center text-gray-600 text-xs md:text-sm">
              Don't have an account?{" "}
              <Link href="/register" className="text-[#1fea75] hover:text-[#012533] font-bold">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Benefits */}
        <div className="mt-6 md:mt-8 grid grid-cols-3 gap-3 md:gap-4 text-white">
          <div className="text-center">
            <div className="bg-[#1fea75] rounded-full p-2 w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <Icon name="check" className="h-6 w-6 text-[#012533]" />
            </div>
            <p className="text-xs md:text-sm font-medium">Fast</p>
          </div>
          <div className="text-center">
            <div className="bg-[#1fea75] rounded-full p-2 w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <Icon name="lock" className="h-6 w-6 text-[#012533]" />
            </div>
            <p className="text-xs md:text-sm font-medium">Secure</p>
          </div>
          <div className="text-center">
            <div className="bg-[#1fea75] rounded-full p-2 w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <Icon name="phone" className="h-6 w-6 text-[#012533]" />
            </div>
            <p className="text-xs md:text-sm font-medium">Mobile Ready</p>
          </div>
        </div>

        {/* Guest Checkout */}
        <div className="mt-4 md:mt-6 p-3 md:p-4 bg-white rounded-lg shadow-md">
          <p className="text-gray-600 text-xs md:text-sm text-center mb-2 md:mb-3">
            Want to shop without an account?
          </p>
          <Link href="/products" className="block w-full text-center py-2 md:py-2.5 border-2 border-[#1fea75] text-[#1fea75] rounded-lg hover:bg-[#1fea75] hover:text-[#012533] transition font-semibold text-sm md:text-base">
            Continue as Guest
          </Link>
        </div>
      </div>
    </div>
  );
}
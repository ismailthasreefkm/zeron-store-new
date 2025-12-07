"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Icon } from "@/lib/icons";

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading: authLoading } = useAuth();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    // Calculate password strength
    if (name === "password") {
      let strength = 0;
      if (value.length >= 8) strength++;
      if (/[A-Z]/.test(value)) strength++;
      if (/[0-9]/.test(value)) strength++;
      if (/[^A-Za-z0-9]/.test(value)) strength++;
      setPasswordStrength(strength);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    if (!formData.agreeTerms) {
      setError("You must agree to the terms and conditions");
      return;
    }

    setIsLoading(true);

    const result = await register(
      formData.email,
      formData.firstName,
      formData.lastName,
      formData.password,
      formData.confirmPassword
    );

    if (result.success) {
      // Redirect to dashboard
      router.push("/dashboard");
    } else {
      setError(result.error || "Registration failed");
      setIsLoading(false);
    }
  };

  const getPasswordStrengthLabel = () => {
    switch (passwordStrength) {
      case 0:
        return { text: "Very Weak", color: "bg-red-500" };
      case 1:
        return { text: "Weak", color: "bg-orange-500" };
      case 2:
        return { text: "Fair", color: "bg-yellow-500" };
      case 3:
        return { text: "Good", color: "bg-lime-500" };
      case 4:
        return { text: "Strong", color: "bg-green-500" };
      default:
        return { text: "", color: "" };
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
                <Icon name="user" className="h-8 w-8 text-[#012533]" />
              </div>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">Join Us Today</h1>
            <p className="text-gray-300 mt-1 md:mt-2 text-sm md:text-base">Create your account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-3 md:space-y-4">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}
            {/* Name Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
              <div>
                <label htmlFor="firstName" className="block text-gray-700 font-semibold mb-1 md:mb-2 text-xs md:text-sm">
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-3 md:px-4 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] outline-none transition text-sm md:text-base text-gray-900"
                  placeholder="John"
                  required
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-gray-700 font-semibold mb-1 md:mb-2 text-xs md:text-sm">
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-3 md:px-4 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] outline-none transition text-sm md:text-base text-gray-900"
                  placeholder="Doe"
                  required
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-gray-700 font-semibold mb-1 md:mb-2 text-xs md:text-sm">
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
                  className="w-full pl-10 pr-3 md:pr-4 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] outline-none transition text-sm md:text-base text-gray-900"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-gray-700 font-semibold mb-1 md:mb-2 text-xs md:text-sm">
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
                  className="w-full pl-10 pr-12 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] outline-none transition text-sm md:text-base text-gray-900"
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

              {/* Password Strength */}
              {formData.password && (
                <div className="mt-1 md:mt-2">
                  <div className="flex gap-1 mb-0.5 md:mb-1">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full ${
                          i < passwordStrength ? getPasswordStrengthLabel().color : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500">
                    Strength: <span className="font-semibold">{getPasswordStrengthLabel().text}</span>
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-gray-700 font-semibold mb-1 md:mb-2 text-xs md:text-sm">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <Icon name="lock" className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 md:py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1fea75] focus:border-[#1fea75] outline-none transition text-sm md:text-base text-gray-900"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="pt-2">
              <label className="flex items-start cursor-pointer">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="h-4 w-4 text-[#1fea75] focus:ring-[#1fea75] border-gray-300 rounded mt-0.5"
                  required
                />
                <span className="ml-2 text-gray-600 text-sm">
                  I agree to the{" "}
                  <Link href="#" className="text-[#1fea75] hover:text-[#012533]">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="#" className="text-[#1fea75] hover:text-[#012533]">
                    Privacy Policy
                  </Link>
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || authLoading || !formData.agreeTerms}
              className="w-full mt-4 bg-[#1fea75] text-[#012533] py-2.5 rounded-lg font-bold hover:bg-[#18c860] transition disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base"
            >
              {isLoading || authLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <Icon name="spinner" className="h-4 w-4 animate-spin" />
                  Creating Account...
                </div>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="px-6 md:px-8 py-3 md:py-4 bg-gray-50 border-t border-gray-200">
            <p className="text-center text-gray-600 text-xs md:text-sm">
              Already have an account?{" "}
              <Link href="/login" className="text-[#1fea75] hover:text-[#012533] font-bold">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Benefits */}
        <div className="mt-6 md:mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 text-white">
          <div className="text-center">
            <div className="bg-[#1fea75] rounded-full p-2 w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <Icon name="check" className="h-6 w-6 text-[#012533]" />
            </div>
            <p className="text-xs md:text-sm font-medium">Order History</p>
          </div>
          <div className="text-center">
            <div className="bg-[#1fea75] rounded-full p-2 w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <Icon name="creditCard" className="h-6 w-6 text-[#012533]" />
            </div>
            <p className="text-xs md:text-sm font-medium">Save Payments</p>
          </div>
          <div className="text-center">
            <div className="bg-[#1fea75] rounded-full p-2 w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <Icon name="dollar" className="h-6 w-6 text-[#012533]" />
            </div>
            <p className="text-xs md:text-sm font-medium">Discounts</p>
          </div>
          <div className="text-center">
            <div className="bg-[#1fea75] rounded-full p-2 w-12 h-12 flex items-center justify-center mx-auto mb-2">
              <Icon name="phone" className="h-6 w-6 text-[#012533]" />
            </div>
            <p className="text-xs md:text-sm font-medium">Priority Support</p>
          </div>
        </div>
      </div>
    </div>
  );
}
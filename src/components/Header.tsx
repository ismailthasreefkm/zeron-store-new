"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Icon } from "@/lib/icons";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Avatar from "boring-avatars";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const { getCartCount } = useCart();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    router.push("/");
  };

  return (
    <>
      {/* Top Marquee Banner */}
      <div className="bg-gray-100 text-gray-800 border-b border-gray-300 overflow-hidden">
        <div className="marquee-container">
          <div className="marquee-content">
            <span className="inline-flex items-center gap-1.5 px-4 text-xs md:text-sm font-light">
              Instant Delivery Within 15 Minutes | Secure SSL Payment | 24/7 Customer Support | Money-Back Guarantee | 100% Genuine Licenses | Instant Delivery Within 15 Minutes | Secure SSL Payment | 24/7 Customer Support | Money-Back Guarantee
            </span>
          </div>
        </div>
      </div>

      <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 md:py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-1 md:space-x-2 flex-shrink-0">
          <div className="flex items-center">
            <img 
              src="/zeronix-logo-new.webp" 
              alt="Zeronix Store Logo" 
              className="h-8 w-auto md:h-10"
              onError={(e) => {
                console.error('Logo failed to load:', e);
                // Show fallback text if image fails to load
                const fallback = document.getElementById('logo-fallback');
                if (fallback) {
                  fallback.classList.remove('hidden');
                }
                e.currentTarget.style.display = 'none';
              }}
            />
            <span className="text-lg md:text-2xl font-bold text-[#012533] hidden" id="logo-fallback">Zeronix Store</span>
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-6 xl:space-x-8">
          <Link href="/" className="text-[#012533] hover:text-[#1fea75] font-medium transition text-sm xl:text-base">
            Home
          </Link>
          <Link href="/products" className="text-[#012533] hover:text-[#1fea75] font-medium transition text-sm xl:text-base">
            Products
          </Link>
          <Link href="/about" className="text-[#012533] hover:text-[#1fea75] font-medium transition text-sm xl:text-base">
            About
          </Link>
          <Link href="/contact" className="text-[#012533] hover:text-[#1fea75] font-medium transition text-sm xl:text-base">
            Contact
          </Link>
        </nav>
        
        <div className="flex items-center space-x-2 md:space-x-3 lg:space-x-4">
          <Link href="/cart" className="text-[#012533] hover:text-[#1fea75] relative p-2 md:p-0">
            <Icon name="cart" className="h-5 w-5 md:h-6 md:w-6" />
            <span className="absolute -top-1 -right-1 md:top-0 md:right-0 bg-[#1fea75] text-[#012533] text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">{getCartCount()}</span>
          </Link>
          
          {isAuthenticated && user ? (
            /* User Logged In - Show User Menu */
            <div className="relative">
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center space-x-2 text-[#012533] hover:text-[#1fea75] py-2 px-3 rounded-lg hover:bg-gray-100 transition"
              >
                <Avatar
                  size={28}
                  name={user?.firstName || user?.email || "User"}
                  variant="beam"
                  colors={["#0055FF", "#00AAFF", "#00FFAA", "#FFAA00", "#FF5500"]}
                />
                <span className="hidden md:inline text-sm font-medium">{user?.firstName}</span>
                <span>
                  <Icon name="chevronDown" />
                </span>
              </button>
              
              {/* User Dropdown Menu */}
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 z-50">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-semibold text-[#012533]">{user?.firstName} {user?.lastName}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                  <Link href="/dashboard" className="flex items-center space-x-2 px-4 py-2 text-[#012533] hover:bg-[#1fea75] hover:text-[#012533] transition" onClick={() => setIsUserMenuOpen(false)}>
                    <Icon name="edit" />
                    <span>Dashboard</span>
                  </Link>
                  <Link href="/dashboard" className="flex items-center space-x-2 px-4 py-2 text-[#012533] hover:bg-[#1fea75] hover:text-[#012533] transition" onClick={() => setIsUserMenuOpen(false)}>
                    <Icon name="box" />
                    <span>Orders</span>
                  </Link>
                  <Link href="/dashboard" className="flex items-center space-x-2 px-4 py-2 text-[#012533] hover:bg-[#1fea75] hover:text-[#012533] transition" onClick={() => setIsUserMenuOpen(false)}>
                    <Icon name="mapMarker" />
                    <span>Address</span>
                  </Link>
                  <button onClick={handleLogout} className="w-full text-left flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 transition border-t border-gray-100">
                    <Icon name="signOut" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* User Not Logged In - Show Login/Sign Up */
            <>
              <Link href="/login" className="hidden md:block text-[#012533] hover:text-[#1fea75] font-medium transition text-sm">
                Login
              </Link>
              <Link href="/register" className="hidden sm:block bg-[#1fea75] text-[#012533] px-3 md:px-4 py-2 rounded-lg hover:bg-[#18c860] transition font-medium text-sm">
                Sign Up
              </Link>
            </>
          )}
          
          {/* Mobile menu button */}
          <button 
            className="lg:hidden text-[#012533] p-2 hover:bg-gray-100 rounded-lg transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Icon name={isMenuOpen ? "times" : "bars"} className="h-5 w-5 md:h-6 md:w-6" />
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white py-4 px-4 border-t shadow-md">
          <div className="flex flex-col space-y-2">
            <Link href="/" className="text-[#012533] hover:text-[#1fea75] font-medium py-2 px-3 rounded hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link href="/products" className="text-[#012533] hover:text-[#1fea75] font-medium py-2 px-3 rounded hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>
              Products
            </Link>
            <Link href="/about" className="text-[#012533] hover:text-[#1fea75] font-medium py-2 px-3 rounded hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
            <Link href="/contact" className="text-[#012533] hover:text-[#1fea75] font-medium py-2 px-3 rounded hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
            {isAuthenticated && user ? (
              <Link href="/dashboard" className="text-[#012533] hover:text-[#1fea75] font-medium py-2 px-3 rounded hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>
                Dashboard
              </Link>
            ) : null}
            {!isAuthenticated ? (
              <>
                <Link href="/login" className="md:hidden text-[#012533] hover:text-[#1fea75] font-medium py-2 px-3 rounded hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>
                  Login
                </Link>
                <Link href="/register" className="text-[#012533] hover:text-[#1fea75] font-medium py-2 px-3 rounded hover:bg-gray-50" onClick={() => setIsMenuOpen(false)}>
                  Sign Up
                </Link>
              </>
            ) : (
              <button onClick={handleLogout} className="w-full text-left text-red-600 hover:text-red-800 font-medium py-2 px-3 rounded hover:bg-red-50">
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </header>

      <style jsx>{`
        .marquee-container {
          position: relative;
          overflow: hidden;
          height: 28px;
          display: flex;
          align-items: center;
        }
        .marquee-content {
          display: flex;
          white-space: nowrap;
          animation: marquee 30s linear infinite;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .marquee-content:hover {
          animation-play-state: paused;
        }
      `}</style>
    </>
  );
}
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { productsApi } from "@/lib/api";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productsApi.getAll();
        if (response.success && response.data) {
          setProducts(response.data);
        } else {
          setError("Failed to load products");
        }
      } catch (err) {
        console.error("Failed to fetch products:", err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Group products by category
  const groupByCategory = (items: any[]) => {
    return items.reduce((acc: any, item: any) => {
      const cat = item.category || "Other";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(item);
      return acc;
    }, {});
  };

  const groupedProducts = groupByCategory(products);
  const categoryOrder = ["PC Software", "Gaming", "PS5", "Xbox"];

  const ProductCard = ({ product }: { product: any }) => (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1 duration-300">
      <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 h-40 flex items-center justify-center overflow-hidden group">
        {product.image ? (
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              // Show placeholder when image fails to load
              const placeholder = e.currentTarget.parentElement?.querySelector('.placeholder-icon');
              if (placeholder) {
                (placeholder as HTMLElement).style.display = "flex";
              }
            }}
            onLoad={(e) => {
              // Hide placeholder when image loads successfully
              const placeholder = e.currentTarget.parentElement?.querySelector('.placeholder-icon');
              if (placeholder) {
                (placeholder as HTMLElement).style.display = "none";
              }
            }}
          />
        ) : null}
        <div className="placeholder-icon text-4xl opacity-20 group-hover:opacity-30 transition-opacity absolute flex items-center justify-center w-full h-full" style={{ display: product.image ? 'none' : 'flex' }}>
          <span className="text-gray-400">📦</span>
        </div>
        {product.discount > 15 && (
          <div className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full font-bold text-xs shadow-lg">
            -{product.discount}%
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm font-bold text-gray-800 mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-gray-600 text-xs mb-2 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-lg font-bold text-blue-600">${product.price.toFixed(2)}</span>
            {product.discount > 0 && (
              <span className="text-xs text-gray-500 line-through ml-1">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <div className="flex text-yellow-400 text-xs">★★★★★</div>
        </div>
        <Link 
          href={`/product/${product.id}`}
          className="block w-full bg-[#1fea75] text-[#012533] text-center py-2 rounded-lg hover:bg-[#18c860] transition font-medium text-xs shadow-md"
        >
          Buy Now
        </Link>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-[#012533] text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 bg-[#1fea75] bg-opacity-20 px-4 py-2 rounded-full backdrop-blur-sm">
            <span className="animate-ping inline-flex h-2 w-2 rounded-full bg-[#1fea75]"></span>
            <span className="font-semibold text-sm text-[#012533]">⭐ Trusted by 50,000+ customers worldwide</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
            Premium Software
            <span className="block text-[#1fea75]">
              Licenses & Keys
            </span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl mb-8 max-w-3xl mx-auto text-gray-300">
            Get authentic licenses for Windows, Office, Gaming, PlayStation, Xbox and more. 
            Instant delivery • Lifetime activation • Best prices guaranteed!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/products" 
              className="bg-[#1fea75] text-[#012533] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#18c860] transition shadow-2xl hover:scale-105 transform"
            >
              🛍️ Shop Now
            </Link>
            <Link 
              href="/about" 
              className="bg-[#012533] border-2 border-[#1fea75] text-[#1fea75] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#012533]/20 transition"
            >
              Learn More
            </Link>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white opacity-10 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-yellow-300 opacity-10 rounded-full blur-xl"></div>
      </section>

      {/* Trust Badges */}
      {/* <section className="bg-white py-6 md:py-8 border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { icon: "✅", title: "Verified Partner", sub: "Official Reseller" },
              { icon: "🔒", title: "Secure Payment", sub: "SSL Encrypted" },
              { icon: "⚡", title: "Instant Delivery", sub: "Within 15 mins" },
              { icon: "💰", title: "Best Price", sub: "Money-back guarantee" }
            ].map((badge, idx) => (
              <div key={idx} className="text-center p-4 rounded-xl bg-[#012533] bg-opacity-5 hover:shadow-lg transition">
                <div className="text-4xl mb-2 text-[#012533]">{badge.icon}</div>
                <p className="font-bold text-[#012533] text-sm md:text-base">{badge.title}</p>
                <p className="text-gray-600 text-xs md:text-sm">{badge.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Categories Section */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-bold text-center text-[#012533] mb-12">
            Browse by Category
          </h2>
          <div className="flex overflow-x-auto pb-4 -mx-2 px-2 scrollbar-hide">
            <div className="flex flex-nowrap gap-4 min-w-max">
              {[
                { icon: "💻", name: "PC" },
                { icon: "笔记本", name: "LAPTOPS" },
                { icon: "🎮", name: "GAMING PC" },
                { icon: "🌐", name: "NETWORKING" },
                { icon: "💾", name: "SOFTWARES" },
                { icon: "📱", name: "MOBILE" },
                { icon: "🎧", name: "ACCESSORIES" },
                { icon: "🔧", name: "OTHERS" }
              ].map((category, index) => (
                <div 
                  key={index}
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 hover:bg-[#1fea75] hover:text-[#012533] transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md border border-gray-100 flex-shrink-0 w-24 md:w-32"
                >
                  <span className="text-2xl mb-2">{category.icon}</span>
                  <span className="text-xs md:text-sm font-semibold text-center text-gray-800 group-hover:text-[#012533]">{category.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* PC Software Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-[#012533] flex items-center gap-2">
                💻 PC Software
              </h2>
              <p className="text-gray-600 text-sm md:text-base mt-1">Windows, Office, Adobe & More</p>
            </div>
            <Link href="/products?cat=pc" className="text-[#1fea75] hover:text-[#012533] font-semibold text-sm md:text-base">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {(groupedProducts["PC Software"] || []).slice(0, 6).map((product: any) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      {/* Gaming Software Section */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-[#012533] flex items-center gap-2">
                🎮 Gaming Software
              </h2>
              <p className="text-gray-600 text-sm md:text-base mt-1">Steam, Discord, Game Pass & More</p>
            </div>
            <Link href="/products?cat=gaming" className="text-[#1fea75] hover:text-[#012533] font-semibold text-sm md:text-base">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {(groupedProducts["Gaming"] || []).slice(0, 6).map((product: any) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      {/* PS5 Software Section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-[#012533] flex items-center gap-2">
                🎯 PS5 Software
              </h2>
              <p className="text-gray-600 text-sm md:text-base mt-1">PlayStation Games & Subscriptions</p>
            </div>
            <Link href="/products?cat=ps5" className="text-[#1fea75] hover:text-[#012533] font-semibold text-sm md:text-base">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {(groupedProducts["PS5"] || []).slice(0, 6).map((product: any) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      {/* Xbox Software Section */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-4xl font-bold text-[#012533] flex items-center gap-2">
                🎮 Xbox Software
              </h2>
              <p className="text-gray-600 text-sm md:text-base mt-1">Xbox Games & Memberships</p>
            </div>
            <Link href="/products?cat=xbox" className="text-[#1fea75] hover:text-[#012533] font-semibold text-sm md:text-base">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {(groupedProducts["Xbox"] || []).slice(0, 6).map((product: any) => <ProductCard key={product.id} product={product} />)}
          </div>
        </div>
      </section>

      {/* Limited Offer Banner */}
      <section className="py-12 md:py-16 bg-[#1fea75] text-[#012533]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">⏰ Flash Sale Alert!</h2>
          <p className="text-lg md:text-2xl mb-6">Get up to <span className="font-bold text-4xl">40% OFF</span> this weekend only!</p>
          <Link href="/products" className="inline-block bg-[#012533] text-[#1fea75] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#012533]/90 transition shadow-2xl hover:scale-105 transform border-2 border-[#012533]">
            Grab Deals Now →
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#012533]">Why Choose LicenseStore?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "⚡", title: "Instant Delivery", desc: "Get your license key via email within 15 minutes" },
              { icon: "🛡️", title: "100% Genuine", desc: "All our licenses are authentic and verified" },
              { icon: "💬", title: "24/7 Support", desc: "Our team is always ready to help you" }
            ].map((item, idx) => (
              <div key={idx} className="text-center p-8 rounded-2xl bg-[#012533] bg-opacity-5 hover:shadow-xl transition">
                <div className="text-6xl mb-4 text-[#012533]">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-[#012533]">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

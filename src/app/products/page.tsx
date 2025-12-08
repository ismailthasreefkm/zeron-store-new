"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { productsApi } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { Icon } from "@/lib/icons";
import { toast } from 'react-toastify';
import { Suspense } from 'react';

// Separate component for the main content that uses useSearchParams
function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const { addToCart } = useCart();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "All");
  const [isFilterOpen, setIsFilterOpen] = useState(false); // For mobile filter drawer
  const [categories, setCategories] = useState<string[]>(["All"]); // Will be populated from DB

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productsApi.getAll();
        if (response.success && response.data) {
          setProducts(response.data);
          
          // Extract unique categories from actual products
          const uniqueCategories = Array.from(
            new Set(response.data.map((p: any) => p.category))
          ) as string[];
          setCategories(["All", ...uniqueCategories.sort()]);
        } else {
          setError(response.error || "Failed to load products");
        }
      } catch (err) {
        setError("Failed to fetch products");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  if (loading) {
    return (
      <div className="bg-gray-50 py-8 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-xl shadow-lg">
          <p className="text-red-600 mb-4">Error: {error}</p>
          <Link href="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  const ProductCard = ({ product }: { product: any }) => (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1 duration-300">
      <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 h-40 flex items-center justify-center overflow-hidden group">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.currentTarget.style.display = "none";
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
          <Icon name="box" className="text-gray-400" size="2x" />
        </div>
        {product.discount > 0 && (
          <div className="absolute top-2 right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full font-bold text-xs shadow-lg">
            -{product.discount}%
          </div>
        )}
      </div>
      <div className="p-3">
        <div className="flex justify-between items-start mb-1">
          <div className="flex-1">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-0.5 rounded mb-1">
              {product.category}
            </span>
            <h3 className="font-normal text-gray-700 text-xs line-clamp-2">{product.name}</h3>
          </div>
        </div>
        <p className="text-gray-600 text-xs mb-2 line-clamp-2">{product.description}</p>
        <div className="flex justify-between items-center mb-3">
          <div>
            <span className="text-lg font-bold text-[#1fea75]">${product.price.toFixed(2)}</span>
            {product.discount > 0 && product.originalPrice && (
              <span className="text-xs text-gray-500 line-through ml-1">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
          <div className="flex text-yellow-400 text-xs">
            ★★★★★
          </div>
        </div>
        <div className="flex gap-1">
          <Link
            href={`/product/${product.id}`}
            className="flex-1 bg-[#1fea75] text-[#012533] px-2 py-1.5 rounded text-xs hover:bg-[#18c860] transition font-medium text-center"
          >
            View
          </Link>
          <button 
            onClick={() => {
              addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1,
              });
              toast.success("Product added to cart!", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
              });
            }}
            className="bg-[#012533] text-[#1fea75] px-2 py-1.5 rounded text-xs hover:bg-[#012533]/90 transition font-medium flex items-center justify-center"
            title="Add to Cart"
          >
            <Icon name="cart" size="1x" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 py-8 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="text-sm mb-6">
          <ol className="list-none p-0 inline-flex">
            <li className="flex items-center">
              <Link href="/" className="text-[#1fea75] hover:underline">Home</Link>
              <svg className="fill-current w-3 h-3 mx-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/>
              </svg>
            </li>
            <li className="flex items-center">
              <span className="text-gray-500">Products</span>
            </li>
          </ol>
        </nav>

        {/* Page Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#012533] mb-2">Software Licenses</h1>
            <p className="text-gray-600">Browse our collection of genuine software licenses</p>
          </div>
          <div className="mt-4 md:mt-0">
            <p className="text-gray-600 font-semibold">{filteredProducts.length} products found</p>
          </div>
        </div>

        {/* Category Filter Tabs - Hidden on mobile, shown on desktop */}
        <div className="hidden md:block mb-8 bg-white rounded-lg p-4 shadow-sm">
          <p className="text-gray-700 font-semibold mb-3">Filter by Category:</p>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-[#1fea75] text-[#012533] shadow-lg"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Floating Filter Button - Visible only on mobile */}
        <button 
          onClick={() => setIsFilterOpen(true)}
          className="md:hidden fixed bottom-6 right-6 bg-[#1fea75] text-[#012533] p-4 rounded-full shadow-lg z-30 flex items-center justify-center hover:bg-[#18c860] transition"
        >
          <Icon name="bars" className="h-6 w-6" />
        </button>

        {/* Filter Drawer for Mobile */}
        {isFilterOpen && (
          <div className="md:hidden fixed inset-0 z-50">
            {/* Backdrop with blur effect and theme color with reduced opacity */}
            <div 
              className="absolute inset-0 bg-[#012533] opacity-95 backdrop-blur-sm transition-opacity duration-300 ease-in-out"
              onClick={() => setIsFilterOpen(false)}
            ></div>
            
            {/* Drawer */}
            <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 transform transition-transform duration-300 ease-in-out">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-[#012533]">Filter by Category</h3>
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <Icon name="times" className="h-6 w-6" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setIsFilterOpen(false);
                    }}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-all text-center ${
                      selectedCategory === category
                        ? "bg-[#1fea75] text-[#012533] shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 mb-12">
            {filteredProducts.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No products found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Main component with Suspense wrapper
export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="bg-gray-50 py-8 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  );
}
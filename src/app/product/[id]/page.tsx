"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { productsApi } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { Icon } from "@/lib/icons";
import { toast } from 'react-toastify';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  const productId = params.id as string;

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productsApi.getById(productId);
        if (response.success && response.data) {
          setProduct(response.data);
        } else {
          setError("Product not found");
        }
      } catch (err) {
        setError("Failed to fetch product");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  // Fetch related products (same category)
  useEffect(() => {
    const fetchRelated = async () => {
      if (product) {
        try {
          const response = await productsApi.getAll();
          if (response.success && response.data) {
            const related = response.data
              .filter((p: any) => p.category === product.category && p.id !== product.id)
              .slice(0, 4);
            setRelatedProducts(related);
          }
        } catch (err) {
          console.error("Failed to fetch related products", err);
        }
      }
    };

    fetchRelated();
  }, [product]);

  const handleAddToCart = () => {
    setAddingToCart(true);
    if (product) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity,
      });
      setTimeout(() => {
        setAddingToCart(false);
        // Replace alert with toast notification
        toast.success("Product added to cart!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
      }, 300);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => router.push("/cart"), 500);
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-xl shadow-lg">
          <p className="text-red-600 mb-4">Error: {error || "Product not found"}</p>
          <Link href="/products" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const RelatedProductCard = ({ relProduct }: { relProduct: any }) => (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1 duration-300">
      <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 h-32 flex items-center justify-center overflow-hidden group">
        {relProduct.image ? (
          <img
            src={relProduct.image}
            alt={relProduct.name}
            className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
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
        <div className="placeholder-icon text-3xl opacity-20 group-hover:opacity-30 transition-opacity absolute flex items-center justify-center w-full h-full" style={{ display: relProduct.image ? 'none' : 'flex' }}>
          <Icon name="box" className="text-gray-400" size="2x" />
        </div>
      </div>
      <div className="p-3">
        <div className="flex justify-between items-start mb-1">
          <div className="flex-1">
            <h3 className="font-bold text-[#012533] text-sm line-clamp-1">{relProduct.name}</h3>
            <p className="text-gray-600 text-xs mt-1">{relProduct.category}</p>
          </div>
          <span className="bg-[#1fea75] text-[#012533] text-xs font-semibold px-2 py-0.5 rounded">${relProduct.price.toFixed(2)}</span>
        </div>
        <div className="mt-3 flex justify-between items-center gap-2">
          <Link
            href={`/product/${relProduct.id}`}
            className="flex-1 bg-[#1fea75] text-[#012533] px-2 py-1 rounded text-xs hover:bg-[#18c860] transition text-center"
          >
            View
          </Link>
          <button 
            onClick={() => {
              addToCart({ 
                id: relProduct.id, 
                name: relProduct.name, 
                price: relProduct.price, 
                image: relProduct.image, 
                quantity: 1 
              });
              // Replace alert with toast notification
              toast.success("Product added to cart!", {
                position: "top-right",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
              });
            }} 
            className="bg-[#012533] text-[#1fea75] px-2 py-1 rounded text-xs hover:bg-[#012533]/90 transition flex items-center justify-center"
          >
            <Icon name="cart" size="1x" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-50 py-8">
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
              <Link href="/products" className="text-[#1fea75] hover:underline">Products</Link>
              <svg className="fill-current w-3 h-3 mx-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"/>
              </svg>
            </li>
            <li className="flex items-center">
              <span className="text-gray-500">{product.name}</span>
            </li>
          </ol>
        </nav>

        {/* Product Detail */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
          <div className="md:flex">
            {/* Product Image */}
            <div className="md:w-1/2 p-6 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-96 object-contain p-4 rounded-lg"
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
              <div className="placeholder-icon bg-gradient-to-br from-blue-50 to-indigo-50 w-full h-96 flex items-center justify-center text-6xl opacity-20 rounded-lg" style={{ display: product.image ? 'none' : 'flex' }}>
                <Icon name="box" size="3x" className="text-gray-400" />
              </div>
            </div>
            
            {/* Product Info */}
            <div className="md:w-1/2 p-8">
              <div className="mb-4">
                <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-2.5 py-0.5 rounded">
                  Genuine License
                </span>
                <span className="inline-block bg-green-100 text-green-800 text-sm font-semibold px-2.5 py-0.5 rounded ml-2">
                  Digital Delivery
                </span>
              </div>
              
              <h1 className="text-3xl font-bold text-[#012533] mb-4">{product.name}</h1>
              
              <div className="flex items-center mb-6">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <svg 
                      key={i} 
                      xmlns="http://www.w3.org/2000/svg" 
                      className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                      viewBox="0 0 20 20" 
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-600">({product.reviewCount} reviews)</span>
              </div>
              
              <p className="text-gray-600 mb-6">
                {product.description}
              </p>
              
              <div className="mb-6">
                <h3 className="text-lg font-bold text-[#012533] mb-2">Features:</h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-1">
                  {product.features?.map((feature: string, index: number) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-3xl font-bold text-[#1fea75]">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <>
                      <span className="ml-2 text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
                      {product.discount > 0 && (
                        <span className="ml-2 bg-red-100 text-red-800 text-sm font-semibold px-2 py-0.5 rounded">
                          Save {product.discount}%
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Quantity:</label>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
                  >
                    -
                  </button>
                  <span className="text-lg font-bold w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
                  >
                    +
                  </button>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-bold text-[#012533] mb-2">Delivery Method:</h3>
                <p className="text-gray-600">Instant digital delivery via email within 1 hour of purchase</p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={addingToCart}
                  className="bg-[#1fea75] text-[#012533] px-6 py-3 rounded-lg font-semibold hover:bg-[#18c860] transition flex-1 min-w-[200px] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Icon name="cart" />
                  {addingToCart ? "Adding..." : "Add to Cart"}
                </button>
                <button
                  onClick={handleBuyNow}
                  className="border-2 border-[#1fea75] text-[#1fea75] px-6 py-3 rounded-lg font-semibold hover:bg-[#1fea75] hover:text-[#012533] transition flex-1 min-w-[200px] flex items-center justify-center gap-2"
                >
                  <Icon name="creditCard" />
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Product Tabs */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex flex-wrap">
              <button className="py-4 px-6 text-[#1fea75] border-b-2 border-[#1fea75] font-medium">
                Description
              </button>
              <button className="py-4 px-6 text-gray-500 hover:text-gray-700 font-medium">
                Specifications
              </button>
              <button className="py-4 px-6 text-gray-500 hover:text-gray-700 font-medium">
                Reviews ({product.reviewCount})
              </button>
              <button className="py-4 px-6 text-gray-500 hover:text-gray-700 font-medium">
                FAQ
              </button>
            </nav>
          </div>
          
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">{product.name} License</h3>
            <p className="text-gray-600 mb-4">
              This is a genuine {product.name} license key issued by Microsoft. After purchase, you'll receive your license key via email which you can use to activate {product.name} on your device.
            </p>
            
            <h4 className="text-lg font-bold text-gray-800 mb-3">What You'll Get:</h4>
            <ul className="list-disc pl-5 text-gray-600 mb-4 space-y-1">
              <li>Fully genuine {product.name} license key</li>
              <li>Instant delivery via email (within 1 hour)</li>
              <li>Lifetime activation for one PC</li>
              <li>Official Microsoft support</li>
              <li>Free updates for the life of the installation</li>
            </ul>
            
            <h4 className="text-lg font-bold text-gray-800 mb-3">System Requirements:</h4>
            <ul className="list-disc pl-5 text-gray-600 mb-4 space-y-1">
              {product.specifications?.map((spec: string, index: number) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-blue-700">
                    <strong>Note:</strong> This license is for personal/home use only. For business/commercial use, please purchase {product.name.replace("Home", "Pro")}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="bg-gray-50 py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12 text-[#012533]">Related Products</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {relatedProducts.map((relProduct: any) => (
                  <RelatedProductCard key={relProduct.id} relProduct={relProduct} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
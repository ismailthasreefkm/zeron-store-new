import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#012533] text-white py-8 md:py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-6 md:mb-8">
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative w-8 h-8 rounded-full bg-[#1fea75] flex items-center justify-center flex-shrink-0">
                <Image 
                  src="/images/zeronix-logo-new.webp" 
                  alt="Zeronix Logo" 
                  width={24} 
                  height={24} 
                  className="object-contain"
                />
              </div>
              <h3 className="text-lg md:text-2xl font-bold">Zeronix</h3>
            </div>
            <p className="text-gray-300 text-sm">
              Your trusted source for genuine software licenses at competitive prices.
            </p>
          </div>
          
          <div>
            <h4 className="text-base md:text-lg font-bold mb-4 text-[#1fea75]">Quick Links</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <Link href="/" className="hover:text-[#1fea75] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#1fea75] transition">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#1fea75] transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#1fea75] transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-[#1fea75] transition">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-base md:text-lg font-bold mb-4 text-[#1fea75]">Products</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <Link href="/products?category=PC%20Software" className="hover:text-[#1fea75] transition">
                  PC Software
                </Link>
              </li>
              <li>
                <Link href="/products?category=Gaming" className="hover:text-[#1fea75] transition">
                  Gaming
                </Link>
              </li>
              <li>
                <Link href="/products?category=PS5" className="hover:text-[#1fea75] transition">
                  PlayStation
                </Link>
              </li>
              <li>
                <Link href="/products?category=Xbox" className="hover:text-[#1fea75] transition">
                  Xbox
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#1fea75] transition">
                  All Products
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-base md:text-lg font-bold mb-4 text-[#1fea75]">Contact Us</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#1fea75]" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span>support@zeronix.com</span>
              </li>
              <li className="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#1fea75]" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mt-0.5 flex-shrink-0 text-[#1fea75]" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span>123 Software Street, Tech City</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-6 md:pt-8 text-center text-gray-400 text-xs md:text-sm">
          <p>&copy; {new Date().getFullYear()} Zeronix. All rights reserved. | Genuine Software Licenses</p>
        </div>
      </div>
    </footer>
  );
}
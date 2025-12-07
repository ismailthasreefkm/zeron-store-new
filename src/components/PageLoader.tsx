"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function PageLoader() {
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-white bg-opacity-90 backdrop-blur-sm flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        {/* Animated Logo */}
        <div className="relative">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#012533] flex items-center justify-center animate-pulse">
            <Image 
              src="/zeronix-z-logo.webp" 
              alt="Zeronix Store Logo" 
              width={60}
              height={60}
              className="rounded-full"
            />
          </div>
          <div className="absolute inset-0 rounded-full border-4 border-[#1fea75] border-t-transparent animate-spin"></div>
        </div>

        {/* Loading Text */}
        <div className="flex flex-col items-center">
          <p className="text-[#012533] font-semibold text-lg md:text-xl">Loading...</p>
          <p className="text-[#012533] text-sm opacity-70">Please wait</p>
        </div>

        {/* Progress Bar */}
        <div className="w-48 md:w-64 h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-[#1fea75] rounded-full animate-progress"></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
        .animate-progress {
          animation: progress 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
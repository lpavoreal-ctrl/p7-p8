"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getToken, logoutUser } from "@/app/lib/auth";
import { Button } from "@/app/components/ui/button"; // Assuming you have imported/used this for consistency

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [tokenLoaded, setTokenLoaded] = useState(false);

  useEffect(() => {
    const token = getToken();
    // Check if the token is present
    if (!token) {
      // If no token, redirect to login
      router.push("/login");
    } else {
      // If token is present, allow content to load
      setTokenLoaded(true);
    }
  }, [router]);

  // Prevent rendering children before token check redirects
  if (!tokenLoaded) return null;

  function handleLogout() {
    logoutUser();
    router.push("/login");
  }

  return (
    // THEME UPDATE: Soft gradient background (light blush/rose) and rose-brown text
    <div className="flex flex-col h-screen bg-gradient-to-b from-[#f9f5f5] via-[#f9e9e9] to-[#ffffff] text-[#4b3c3c] font-sans">
      
      {/* Header - White/Blush, Soft Shadow, Rose Gold Accent */}
      <header className="bg-white/95 shadow-lg border-b border-[#e8dcdc] flex items-center justify-between px-6 py-4">
        {/* Title - Rose Gold Gradient */}
        <h2 className="font-serif font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-[#d6a3c0] to-[#b886a0]">
          Elegance Dashboard
        </h2>

        <div className="flex items-center space-x-4">
          <Button
            // Button Style: Rose/Magenta background, matching the theme
            className="px-4 py-2 bg-[#d6a3c0] hover:bg-[#b886a0] text-white font-bold rounded-full transition-all duration-300 shadow-md shadow-pink-200/50"
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-auto">
        {children}
      </main>
    </div>
  );
}
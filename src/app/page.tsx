"use client";

import React from "react";
import Link from "next/link";

export default function Home() {
  // Styles for the elegant, feminine dashboard look
  const DashboardCard = ({ children }: { children: React.ReactNode }) => (
    <div className="p-4 bg-[#ffffff]/80 rounded-lg border border-[#e8dcdc] shadow-xl shadow-pink-100/50 h-full">
      {children}
    </div>
  );

  return (
    <div className="relative flex min-h-screen flex-col bg-gradient-to-b from-[#f9f5f5] via-[#f9e9e9] to-[#ffffff] text-[#4b3c3c] font-sans overflow-hidden">

      {/* Header */}
      <header className="w-full py-4 px-6 sm:px-12 flex justify-between items-center bg-white/90 backdrop-blur-md border-b border-[#e8dcdc] shadow-md">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#b886a0] tracking-wider font-serif">
          Elegance Dashboard
        </h1>

        <nav className="space-x-3 sm:space-x-5 flex items-center">
          <Link
            href="/login"
            className="px-4 py-2 text-sm sm:text-base rounded-full border border-[#d6a3c0] text-[#d6a3c0] hover:bg-[#d6a3c0] hover:text-white transition-all duration-200 font-medium"
          >
            Sign In
          </Link>

          <Link
            href="/register"
            className="px-4 py-2 text-sm sm:text-base rounded-full bg-[#d6a3c0] text-white font-bold hover:bg-[#b886a0] transition-all duration-200 shadow-lg shadow-pink-200/50"
          >
            Start Managing
          </Link>
        </nav>
      </header>

      {/* Main Dashboard Preview Section */}
      <main className="flex flex-col items-center text-center px-6 sm:px-12 py-16 sm:py-24 flex-grow">
        <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#d6a3c0] to-[#b886a0] leading-tight animate-fade-in font-serif">
          Your Sophisticated Control Panel
        </h2>

        <p className="max-w-xl text-[#7c6a6a] mb-12 text-base sm:text-xl leading-relaxed animate-fade-in delay-200">
          **Sign in** to harmonize your data and tasks, or **Register** to unlock your beautiful, personalized workspace today.
        </p>

        {/* Dashboard Placeholder/Preview */}
        <section className="w-full max-w-5xl p-6 bg-[#f5ebeb]/90 backdrop-blur-sm rounded-xl border border-[#d6a3c0] shadow-[0_0_50px_rgba(214,163,192,0.4)] animate-fade-in delay-400">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Top Left - KPI / Metric Card */}
            <DashboardCard>
              <p className="text-sm text-[#b886a0]">Creative Projects</p>
              <p className="text-3xl font-bold mt-1 text-[#4b3c3c]">85% Complete</p>
              <div className="h-2 bg-[#f0e4e4] rounded mt-2">
                <div className="w-[85%] h-full bg-[#d6a3c0] rounded"></div>
              </div>
            </DashboardCard>

            {/* Top Center - Main Call to Action (Big Login/Register Prompt) */}
            <div className="md:col-span-1 flex flex-col items-center justify-center p-6 bg-[#d6a3c0]/10 rounded-xl border-2 border-dashed border-[#d6a3c0] text-center space-y-4">
              <p className="text-lg font-bold text-[#b886a0]">
                ELEVATE YOUR WORKSPACE
              </p>
              <Link
                href="/login"
                className="w-full py-3 bg-[#e0b0d0] text-white font-extrabold rounded-md hover:bg-[#d6a3c0] transition-colors shadow-md"
              >
                LOG IN
              </Link>
              <Link
                href="/register"
                className="w-full py-3 bg-[#b886a0] text-white font-extrabold rounded-md hover:bg-[#a1708a] transition-colors shadow-md"
              >
                JOIN NOW
              </Link>
            </div>

            {/* Top Right - Status Card */}
            <DashboardCard>
              <p className="text-sm text-[#b886a0]">Client Interactions</p>
              <p className="text-3xl font-bold mt-1 text-[#4b3c3c]">3.2k</p>
              <p className="text-xs text-[#7c6a6a] mt-1">This Month</p>
              <div className="h-6 mt-3 bg-[#f0e4e4] rounded flex items-center px-2">
                <div className="w-2 h-2 rounded-full bg-pink-500 mr-2 animate-pulse"></div>
                <span className="text-xs text-pink-400">All Metrics Monitored</span>
              </div>
            </DashboardCard>
            
            {/* Bottom Row - Placeholder Graph/Chart */}
            <div className="md:col-span-3">
              <DashboardCard>
                <p className="text-sm text-[#b886a0] mb-2">Engagement Overview</p>
                {/* Simulated Chart/Graph */}
                <div className="h-40 flex items-end justify-between p-2">
                  {[...Array(10)].map((_, i) => (
                    <div
                      key={i}
                      className="w-4 bg-[#e0b0d0] rounded-t-full"
                      style={{ height: `${Math.random() * 80 + 20}%`, opacity: 0.7 + (i / 10) * 0.3 }}
                    ></div>
                  ))}
                  <div className="h-full w-full absolute left-0 top-0 border-t border-dashed border-[#e8dcdc] mt-[50%]"></div>
                </div>
              </DashboardCard>
            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center text-sm text-[#7c6a6a] bg-white/90 backdrop-blur-md shadow-inner border-t border-[#e8dcdc]">
        <p className="hover:text-[#d6a3c0] transition-colors duration-200 font-serif">
          © {new Date().getFullYear()} Elegance Dashboard • Design & Harmony
        </p>
      </footer>

      {/* Animations CSS */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          opacity: 0;
          animation: fade-in 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </div>
  );
}
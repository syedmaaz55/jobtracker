"use client";
import { useAuth } from "../context/AuthContext";
import { auth } from "../firebase/config";
import { signOut } from "firebase/auth";
import { useState } from "react";

export default function Navbar() {
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll effect to make navbar look professional
  if (typeof window !== "undefined") {
    window.onscroll = () => {
      setIsScrolled(window.pageYOffset > 20);
    };
  }

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-6 py-4 ${
        isScrolled 
        ? "bg-black/60 backdrop-blur-xl border-b border-white/5 py-3" 
        : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-600 blur-lg opacity-20 group-hover:opacity-50 transition-opacity"></div>
            <div className="relative w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-2xl border border-white/10 group-hover:rotate-6 transition-transform">
              <span className="font-black italic text-white tracking-tighter">JT</span>
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <h1 className="text-lg font-black italic tracking-tighter uppercase group-hover:text-blue-500 transition-colors">
              JobTracker
            </h1>
            <span className="text-[7px] font-bold text-blue-600 tracking-[0.3em] uppercase opacity-80">v2.0 Pro</span>
          </div>
        </div>
        
        {/* User Actions */}
        <div className="flex items-center gap-4 md:gap-8">
          {/* User Info (Hidden on mobile) */}
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest leading-none mb-1">Authenticated</span>
            <span className="text-xs font-medium text-white/80">{user?.email?.split('@')[0]}</span>
          </div>

          <div className="h-8 w-[1px] bg-white/10 hidden sm:block"></div>

          {/* Logout Button */}
          <button 
            onClick={() => signOut(auth)}
            className="group relative px-6 py-2 overflow-hidden rounded-full transition-all"
          >
            {/* Hover Background */}
            <div className="absolute inset-0 bg-red-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            
            <div className="relative flex items-center gap-2">
              <span className="text-[10px] font-black text-gray-400 group-hover:text-red-500 uppercase tracking-[0.2em] transition-all">
                Logout
              </span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-3 w-3 text-gray-400 group-hover:text-red-500 group-hover:translate-x-1 transition-all" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
}
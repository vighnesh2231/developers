"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full sticky top-0 z-50 bg-white border-b shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
        
        {/* Left: Logo + Hamburger */}
        <div className="flex items-center space-x-4">
          <Link href="/" className="flex items-center space-x-1">
            <img src="/logo.png" alt="Logo" className="w-14 h-14" />
          </Link>

          {/* Hamburger Icon for Mobile */}
          <button
            className="lg:hidden text-2xl"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex space-x-4 ml-6">
            <Link href="/frontend" className="text-sm text-gray-700 hover:text-[#0B4DA0] font-medium">
              Frontend
            </Link>
            <Link href="/backend" className="text-sm text-gray-700 hover:text-[#0B4DA0] font-medium">
              Backend
            </Link>
            <Link href="/fullstack" className="text-sm text-gray-700 hover:text-[#0B4DA0] font-medium">
              Full-Stack
            </Link>
            <Link href="/mobile" className="text-sm text-gray-700 hover:text-[#0B4DA0] font-medium">
              Mobile
            </Link>
            <Link href="/database" className="text-sm text-gray-700 hover:text-[#0B4DA0] font-medium">
              Database
            </Link>
            <Link href="/devops" className="text-sm text-gray-700 hover:text-[#0B4DA0] font-medium">
              DevOps
            </Link>
          </div>
        </div>

        {/* Center: Search bar (Desktop only) */}
        <div className="hidden md:flex flex-1 mx-4">
          <input
            type="text"
            placeholder="Search developers..."
            className="w-full border border-gray-400 bg-gray-100 text-black placeholder-black rounded-full px-4 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B4DA0]"
          />
        </div>

        {/* Right: Auth Links */}
        <div className="flex items-center space-x-2">
          <Link
            href="/login"
            className="text-[#0B4DA0] font-semibold px-4 py-1 rounded-full hover:bg-[#0B4DA0] hover:text-white transition"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="text-[#0B4DA0] font-semibold px-4 py-1 rounded-full hover:bg-yellow-400 hover:text-white transition"
          >
            Register
          </Link>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setMenuOpen(false)}>
          <div
            className="bg-white w-64 h-full p-6 shadow-lg transform transition-transform duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="text-2xl mb-6"
              onClick={() => setMenuOpen(false)}
            >
              ✕
            </button>

            {/* Mobile Nav Links */}
            <nav className="flex flex-col space-y-4">
              <Link href="/frontend" className="text-gray-700 hover:text-[#0B4DA0] font-medium">
                Frontend
              </Link>
              <Link href="/backend" className="text-gray-700 hover:text-[#0B4DA0] font-medium">
                Backend
              </Link>
              <Link href="/fullstack" className="text-gray-700 hover:text-[#0B4DA0] font-medium">
                Full-Stack
              </Link>
              <Link href="/mobile" className="text-gray-700 hover:text-[#0B4DA0] font-medium">
                Mobile
              </Link>
              <Link href="/database" className="text-gray-700 hover:text-[#0B4DA0] font-medium">
                Database
              </Link>
              <Link href="/devops" className="text-gray-700 hover:text-[#0B4DA0] font-medium">
                DevOps
              </Link>
            </nav>
          </div>
        </div>
      )}
    </nav>
  );
}

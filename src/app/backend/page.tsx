"use client";

import Link from "next/link";
import { useEffect } from "react";
import Image from "next/image";
import Navbar from "./../navbar/page";

export default function BackendPage() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  return (
    <div>
      <Navbar />

      <div className="min-h-screen bg-white text-black px-6 overflow-hidden">
        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-20">

          {/* Left - Image */}
          <div>
            <Image
              src="/backend.jpg"
              alt="Backend development visual"
              width={900}
              height={700}
              className="w-full h-auto object-cover rounded-sm"
            />
          </div>

          {/* Right - Text */}
          <div>
            <h1 className="text-4xl md:text-4xl font-bold mb-5 text-center">
              🖥️ Backend Development
            </h1>

            <p className="text-base mb-6 text-justify">
              Backend development focuses on the server side of a web
              application. It involves building APIs, managing databases,
              handling authentication, and making sure everything behind the
              scenes works correctly and securely. A strong backend keeps the
              entire application running smoothly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6">
              <Link
                href="/exploremore_backend"
                className="bg-gray-200 text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-300 transition w-auto"
              >
                explore more
              </Link>

              <Link
                href="/dashboard"
                className="bg-gray-200 text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-300 transition w-auto"
              >
                developers
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

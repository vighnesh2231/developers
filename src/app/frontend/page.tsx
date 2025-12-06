"use client";
import Link from "next/link";
import { useEffect } from "react";
import Navbar from "./../navbar/page";
import Image from "next/image";

export default function Frontendpage() {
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-20">
          <div>
            <Image
              src="/web.jpg"
              alt="Frontend development visual"
              width={800}
              height={600}
              className="w-full h-auto object-cover rounded-sm"
            />
          </div>

          <div>
            <h1 className="text-4xl md:text-4xl font-bold mb-5 text-center">
              🧑‍💻 Frontend Development
            </h1>
            <p className="text-base mb-6 text-justify">
              Frontend development focuses on the parts of an application that
              users see and interact with in the browser.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-6">
              <Link
                href="/exploremore_frontend"
                className="bg-gray-200 text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-300 transition w-auto"
              >
                explore more
              </Link>
              <Link
                href="/dashboard"
                className="bg-gray-200 text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-300 transition w-auto"
              >
                developer&apos;s
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

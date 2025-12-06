"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "./navbar/page";

type CardProps = {
  title: string;
  icon: string;
  description: string;
  href: string;
};

function InfoCard({ title, icon, description, href }: CardProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (token) {
      router.push(href);
    } else {
      alert("Please log in first to access this section.");
    }
  };

  return (
    <article
      onClick={handleClick}
      className="bg-gray-100 shadow-md p-5 rounded-lg transition duration-300 hover:scale-105 hover:shadow-xl cursor-pointer h-52 flex flex-col items-center justify-center text-center"
    >
      <div className="w-12 h-12 bg-[#0B4DA0] rounded-full flex items-center justify-center mb-2">
        <i className={`${icon} text-white text-xl`} />
      </div>

      <h2 className="font-bold uppercase text-sm">{title}</h2>
      <p className="text-xs leading-tight mt-1">{description}</p>
    </article>
  );
}

export default function Dashboard() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  const cardData: CardProps[] = [
    { title: "Frontend Developer", icon: "fas fa-paint-brush", description: "Specializes in UI and user experience", href: "/frontend" },
    { title: "Backend Developer", icon: "fas fa-database", description: "Server logic, APIs and databases", href: "/backend" },
    { title: "Full-Stack Developer", icon: "fas fa-layer-group", description: "Builds both frontend and backend", href: "/fullstack" },
    { title: "Mobile Developer", icon: "fas fa-mobile-alt", description: "iOS and Android app development", href: "/mobile" },
    { title: "Database Developer", icon: "fas fa-server", description: "Database schema and performance", href: "/database" },
    { title: "DevOps Engineer", icon: "fas fa-tools", description: "Automation, CI/CD and cloud", href: "/devops" }
  ];

  if (isAuthenticated === null) return null;

  return (
    <div>
      <Navbar />

      <main className="min-h-screen bg-white text-black flex flex-col items-center px-4 py-10">
        <h1 className="text-7xl font-semibold text-[#0B4DA0] text-center mb-10">
          Become A Developer
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center max-w-6xl mb-10">
          <div className="w-full rounded-xl overflow-hidden">
            <Image
              src="/devteam.jpg"
              alt="Developers working together"
              width={900}
              height={600}
              className="rounded-sm"
            />
          </div>

          <div className="text-base px-4">
            <h2 className="text-2xl font-bold text-[#0B4DA0] mb-4">
              Shape the Web and Build the Future
            </h2>

            <p className="text-base text-gray-700 leading-relaxed">
              Becoming a developer means shaping the digital world around us.
              You will build applications, solve real problems and bring ideas
              to life. Start your journey with us today.
            </p>
          </div>
        </div>

        <h2 className="text-5xl font-bold text-[#0B4DA0] mb-10">
          Developers in IT
        </h2>

        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-10">
          {cardData.map((card, index) => (
            <InfoCard key={index} {...card} />
          ))}
        </section>

        <Link
          href="/"
          className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition"
        >
          Go to top
        </Link>
      </main>
    </div>
  );
}

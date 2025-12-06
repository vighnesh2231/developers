"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "./../navbar/page";

// Reusable Card Component
function InfoCard({
  title,
  icon,
  description,
  href,
}: {
  title: string;
  icon: string;
  description: string;
  href: string;
}) {
  const router = useRouter();

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
      if (token) {
        router.push(href);
      } else {
        alert("Please log in first to access this section.");
      }
    },
    [router, href]
  );

  return (
    <article
      onClick={handleClick}
      className="text-black bg-gray-100 shadow-md p-5 rounded-lg transform transition duration-300 hover:scale-105 hover:shadow-xl cursor-pointer h-52 flex flex-col items-center justify-center text-center"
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
      return;
    }

    setIsAuthenticated(true);

    // Load Font Awesome once
    const link = document.createElement("link");
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, [router]);

  if (isAuthenticated === null) return null;

  const cardData = [
    {
      title: "Frontend Developer",
      icon: "fas fa-paint-brush",
      description:
        "Builds the UI and layout using HTML, CSS, JavaScript and libraries like React.",
      href: "/frontend",
    },
    {
      title: "Backend Developer",
      icon: "fas fa-database",
      description:
        "Handles server-side logic, APIs and databases with Node.js, Django or Spring Boot.",
      href: "/backend",
    },
    {
      title: "Full-Stack Developer",
      icon: "fas fa-layer-group",
      description: "Works on both frontend and backend systems.",
      href: "/fullstack",
    },
    {
      title: "Mobile App Developer",
      icon: "fas fa-mobile-alt",
      description:
        "Creates Android and iOS apps using Swift, Kotlin or hybrid tools like Flutter.",
      href: "/mobile",
    },
    {
      title: "Database Developer",
      icon: "fas fa-server",
      description: "Writes SQL queries and manages database structure and performance.",
      href: "/database",
    },
    {
      title: "DevOps Engineer",
      icon: "fas fa-tools",
      description:
        "Automates deployments and manages CI/CD pipelines and cloud infrastructure.",
      href: "/devops",
    },
  ];

  return (
    <div>
      <Navbar />

      <div className="flex flex-col items-center justify-center min-h-screen bg-white px-4 py-10">
        <h1 className="text-5xl font-bold text-[#0B4DA0] mb-10">
          Developers In IT
        </h1>

        <section className="text-black grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-10">
          {cardData.map((card) => (
            <InfoCard
              key={card.title}
              title={card.title}
              icon={card.icon}
              description={card.description}
              href={card.href}
            />
          ))}
        </section>

        <Link
          href="/"
          className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition"
        >
          Go to Home Page
        </Link>
      </div>
    </div>
  );
}

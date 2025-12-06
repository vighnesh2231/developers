"use client";
import { useEffect } from "react";
import Navbar from "./../navbar/page";

export default function DatabaseCards() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const databaseTechnologies = [
    { title: "MySQL", icon: "fa-database", color: "text-blue-600" },
    { title: "PostgreSQL", icon: "fa-database", color: "text-indigo-600" },
    { title: "MongoDB", icon: "fa-leaf", color: "text-green-600" },
    { title: "SQLite", icon: "fa-database", color: "text-gray-600" },
    { title: "Oracle DB", icon: "fa-database", color: "text-red-500" },
    { title: "Redis", icon: "fa-database", color: "text-rose-600" },
    { title: "Cassandra", icon: "fa-database", color: "text-purple-600" },
    { title: "Firebase", icon: "fa-fire", color: "text-yellow-500" },
  ];

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-white text-black px-6 md:px-20">
        <h1 className="text-2xl font-semibold text-center p-10">
          🗄️ Popular Database Developer Technologies
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {databaseTechnologies.map((tech, index) => (
            <div
              key={index}
              className="bg-[#f5f5f5] text-black flex flex-col items-center justify-center rounded-lg py-6 shadow-md hover:scale-105 transition duration-300"
            >
              <i className={`fab ${tech.icon} ${tech.color} text-8xl mb-2`} />
              <h2 className="text-2xl font-semibold">{tech.title}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

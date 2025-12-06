"use client";
import { useEffect } from "react";
import Navbar from "./../navbar/page";

export default function BackendCards() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const backendTechnologies = [
    { title: "Node.js", icon: "fa-node-js", color: "text-green-600" },
    { title: "Python", icon: "fa-python", color: "text-yellow-500" },
    { title: "Java", icon: "fa-java", color: "text-red-600" },
    { title: "PHP", icon: "fa-php", color: "text-indigo-600" },
    { title: "Ruby", icon: "fa-gem", color: "text-rose-500" },
    { title: "C#", icon: "fa-code", color: "text-purple-600" },
  ];

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-white text-black px-6 md:px-20">
        <h1 className="text-2xl font-semibold text-center p-10">
          🧠 Popular Backend Developer Languages
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
          {backendTechnologies.map((tech, index) => (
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

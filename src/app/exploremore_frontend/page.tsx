"use client";
import { describe } from "node:test";
import { useEffect } from "react";
import Navbar from "./../navbar/page";

export default function TechCards() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const technologies = [
    { title: "HTML", icon: "fa-html5", color: "text-orange-600" },
    { title: "CSS", icon: "fa-css3-alt", color: "text-blue-600" },
    { title: "JavaScript", icon: "fa-js-square", color: "text-yellow-400" },
    { title: "React", icon: "fa-react", color: "text-cyan-400" },
    { title: "Bootstrap", icon: "fa-bootstrap", color: "text-purple-600" },
    { title: "Tailwind CSS", icon: "fa-wind", color: "text-sky-400" },
  ];

  return (
    <div>
     <Navbar />
    <div className="min-h-screen bg-white text-black px-6 md:px-20 ">
      <h1 className="text-2xl font-semibold text-center p-10">
        🛠️ Typical Frontend Developer langauges
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
        {technologies.map((tech, index) => (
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

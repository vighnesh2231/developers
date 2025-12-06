"use client";
import { useEffect } from "react";
import Navbar from "./../navbar/page";

export default function DevOpsCards() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const devOpsTechnologies = [
    { title: "Docker", icon: "fa-docker", color: "text-blue-500" },
    { title: "Kubernetes", icon: "fa-dharmachakra", color: "text-blue-600" },
    { title: "Git", icon: "fa-git-alt", color: "text-orange-500" },
    { title: "AWS", icon: "fa-aws", color: "text-yellow-500" },
    { title: "Azure", icon: "fa-microsoft", color: "text-blue-700" },
   
    { title: "Ansible", icon: "fa-robot", color: "text-gray-600" },
  ];

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-white text-black px-6 md:px-20">
        <h1 className="text-2xl font-semibold text-center p-10">
          ⚙️ Popular DevOps Tools & Technologies
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
          {devOpsTechnologies.map((tech, index) => (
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

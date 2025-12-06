"use client";
import { useEffect } from "react";
import Navbar from "./../navbar/page";

export default function MobileCards() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const mobileTechnologies = [
    { title: "Flutter", icon: "fa-mobile-screen", color: "text-blue-500" },
    { title: "React Native", icon: "fa-react", color: "text-cyan-500" },
    { title: "Swift", icon: "fa-swift", color: "text-orange-500" }, // Note: FontAwesome may not have Swift logo, might need custom SVG
    { title: "Kotlin", icon: "fa-android", color: "text-green-500" },
    { title: "Java", icon: "fa-java", color: "text-red-600" },
    { title: "Dart", icon: "fa-code", color: "text-indigo-600" },
    { title: "Objective-C", icon: "fa-apple", color: "text-gray-800" },
    { title: "Ionic", icon: "fa-code", color: "text-purple-500" },
  ];

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-white text-black px-6 md:px-20">
        <h1 className="text-2xl font-semibold text-center p-10">
          📱 Popular Mobile Developer Technologies
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {mobileTechnologies.map((tech, index) => (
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

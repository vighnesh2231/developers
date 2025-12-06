"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Navbar from "./../navbar/page";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        username,
        password,
      });

      localStorage.setItem("token", res.data.token);
      alert("Login successful");
      router.push("/dashboard");
    } catch {
      alert("Invalid password or username");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="bg-gray-200 shadow-lg rounded-lg overflow-hidden w-full max-w-4xl grid grid-cols-1 md:grid-cols-2">
          <div className="bg-[#0B4DA0] text-white p-6 flex flex-col items-center justify-center">
            <h2 className="text-3xl font-bold mb-4 text-center">
              Welcome Back
            </h2>
            <p className="text-center mb-6">
              Enter your details to access your dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-6 sm:p-10 bg-gray-200">
            <h2 className="text-2xl font-bold mb-6 text-center text-black">
              Login
            </h2>

            <input
              className="w-full p-2 mb-4 border rounded text-black"
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              className="w-full p-2 mb-4 border rounded text-black"
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
            >
              Login
            </button>

            <p className="text-sm mt-4 text-center text-black">
              Don&apos;t have an account?{" "}
              <a href="/register" className="text-blue-600 hover:underline">
                Register
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

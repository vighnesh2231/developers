"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Navbar from "./../navbar/page";
import Link from "next/link";

type FormType = {
  fullName: string;
  username: string;
  password: string;
  mobile: string;
  email: string;
  address: string;
  qualification: string;
  department: string;
  experience: string;
  github: string;
  linkedin: string;
};

export default function Register() {
  const router = useRouter();

  const [formData, setFormData] = useState<FormType>({
    fullName: "",
    username: "",
    password: "",
    mobile: "",
    email: "",
    address: "",
    qualification: "",
    department: "",
    experience: "",
    github: "",
    linkedin: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/auth/register", formData);
      alert("Registration successful");
      router.push("/login");
    } catch (error) {
      alert("Registration failed");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="flex items-center justify-center min-h-screen bg-gray-100 px-2">
        <div className="bg-gray-200 shadow-lg rounded-lg overflow-hidden w-full max-w-6xl grid grid-cols-1 md:grid-cols-3">

          {/* Left side */}
          <div className="bg-[#0B4DA0] text-white p-4 flex flex-col items-center justify-center">
            <h2 className="text-2xl font-bold mb-2 text-center">Join Us</h2>
            <p className="text-center text-sm mb-4">
              Register now to become part of our developer network.
            </p>
          </div>

          {/* Form section */}
          <form
            onSubmit={handleRegister}
            className="p-4 sm:p-6 bg-gray-200 col-span-2 max-h-screen overflow-y-auto"
          >
            <h2 className="text-xl font-bold mb-4 text-center text-black">
              Register
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { name: "fullName", label: "Full Name", type: "text", required: true },
                { name: "mobile", label: "Mobile Number", type: "number", required: true },
                { name: "username", label: "Username", type: "text", required: true },
                { name: "password", label: "Password", type: "password", required: true },
                { name: "email", label: "Email", type: "email", required: true },
                { name: "address", label: "Address", type: "text", required: true },
                { name: "qualification", label: "Qualification", type: "text", required: true },
                { name: "experience", label: "Work Experience", type: "text", required: false },
                { name: "github", label: "GitHub ID", type: "text", required: false },
                { name: "linkedin", label: "LinkedIn ID", type: "text", required: false }
              ].map(({ name, label, type, required }) => (
                <div key={name}>
                  <label className="block text-sm font-medium text-black mb-1">
                    {label}
                  </label>
                  <input
                    name={name}
                    type={type}
                    required={required}
                    value={formData[name as keyof FormType]}
                    onChange={handleChange}
                    className="w-full p-1 border rounded text-black text-sm"
                  />
                </div>
              ))}

              {/* Dropdown */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-black mb-1">
                  Select IT Department
                </label>

                <select
                  name="department"
                  required
                  value={formData.department}
                  onChange={handleChange}
                  className="w-full p-2 border rounded text-black text-sm"
                >
                  <option value="">-- Select --</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="Fullstack">Fullstack</option>
                  <option value="Mobile Development">Mobile Development</option>
                  <option value="DevOps">DevOps</option>
                  <option value="UI/UX">UI/UX</option>
                  <option value="QA">QA / Testing</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-50 mt-4 bg-blue-500 text-white p-2 rounded hover:bg-blue-600 text-sm"
            >
              Register
            </button>

            <p className="text-sm mt-3 text-black">
              Already have an account?{" "}
              <Link href="/login" className="text-blue-600 hover:underline">
                Login
              </Link>
            </p>
          </form>

        </div>
      </div>
    </div>
  );
}

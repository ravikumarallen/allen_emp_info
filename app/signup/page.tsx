"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    signup(formData);

    alert("Signup Successful");

    router.push("/login");
  };

  return (
    <>
     <main className="min-h-screen bg-linear-to-br from-slate-600 via-indigo-900 to-slate-900 flex flex-col items-center justify-center">
      <div className="w-full flex justify-center">
        <img src="../logo.png" alt="Logo" width={128} height={128} className="mb-8" />
      </div>
        <div className="flex justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-lg w-96"
        > 
          <h2 className="text-3xl font-bold mb-6 text-center">
            Signup
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full p-3 rounded-lg mb-4 border-2 border-solid border-gray-300 focus:border-blue-500 focus:outline-none transition-colors duration-300"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg mb-4 border-2 border-solid border-gray-300 focus:border-blue-500 focus:outline-none transition-colors duration-300"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg mb-4 border-2 border-solid border-gray-300 focus:border-blue-500 focus:outline-none transition-colors duration-300"
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-3 rounded-lg cursor-pointer"
          >
            Create Account
          </button>
           <p className="flex justify-center align-items text-center text-slate-500 dark:text-slate-400 mt-5 mb-2">
               OR 
          </p>
          <div className="text-slate-900 text-sm text-center dark:text-slate-50">You already have an account?
             <Link href="/login" className="text-blue-500 hover:underline"> Login</Link>  
          </div>
        </form>
        </div>
      </main>
    </>
  );
}
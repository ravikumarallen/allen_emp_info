"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const success = login(email, password);

    if (success) {
      router.push("/dashboard");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <>
     
      <main className="min-h-screen bg-linear-to-br from-slate-600 via-indigo-900 to-slate-900 flex flex-col items-center justify-center">
      <div className="w-full flex justify-center">
        <img src="../logo.png" alt="Logo" width={128} height={128} className="mb-8" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-96"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
        Login
        </h2>

        <input
        type="email"
        placeholder="Email"
        className="w-full p-3 rounded-lg mb-4 border-2 border-solid border-gray-300 focus:border-blue-500 focus:outline-none transition-colors duration-300"
        onChange={(e) => setEmail(e.target.value)}
        required
        />

        <input
        type="password"
        placeholder="Password"
        className="w-full p-3 rounded-lg mb-4 border-2 border-solid border-gray-300 focus:border-blue-500 focus:outline-none transition-colors duration-300"
        onChange={(e) => setPassword(e.target.value)}
        required
        />

        <div className="flex items-start flex-wrap gap-2">
        <label className="flex items-center group has-[input:checked]:text-slate-900">
          <input id="remember" name="remember" type="checkbox" className="sr-only" />
          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded outline-1 outline-slate-300 dark:outline-neutral-600 bg-white dark:bg-neutral-700 group-has-[input:checked]:bg-blue-600 group-has-[input:checked]:outline-blue-600 group-focus-within:outline-2 group-focus-within:outline-blue-600" aria-hidden="true">
          <svg className="size-3 text-white opacity-0 group-has-[input:checked]:opacity-100" viewBox="0 0 12 10" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 5l3 3 7-7" />
          </svg>
          </span>
          <span className="ml-3 text-sm text-slate-700 dark:text-slate-300">
          Remember me
          </span>
        </label>

        <a href="#" className="ml-auto text-sm font-medium text-blue-700 dark:text-blue-500 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded">
          Forgot password?
        </a>
        </div>

        <button type="submit" className="w-full bg-blue-500 text-white py-3 rounded-lg my-5 hover:bg-blue-600 cursor-pointer">
        Login
        </button>

        <p className="text-center text-slate-500 dark:text-slate-400 mb-2">
        OR
        </p>

        <div className="text-slate-900 text-sm text-center dark:text-slate-50">
        Don't have an account?
        <Link href="/signup" className="text-blue-500 hover:underline ml-1">Sign up</Link>
        </div>
      </form>
      </main>
    </>
  );
}
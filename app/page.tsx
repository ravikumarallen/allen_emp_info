import Link from "next/link";
import Image from "next/image"; 

export default function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center min-h-screen bg-linear-to-br from-slate-600 via-indigo-900 to-slate-900">
    <img  src="../logo.png" alt="Logo"  width={128} height={128} className="mb-10"/>
      
      <h1 className="text-5xl font-bold mb-6 text-white">
        Employee Management System
      </h1>

      <div className="flex gap-4">
        <Link
          href="/login"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg"
        >
          Login
        </Link>

        <Link
          href="/signup"
          className="bg-indigo-400 text-white px-6 py-3 rounded-lg"
        >
          Signup
        </Link>
      </div>
    </div>
  );
}
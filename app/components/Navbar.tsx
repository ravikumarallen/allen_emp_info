"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { FaRegUserCircle } from "react-icons/fa";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="  bg-sky-700 text-white px-6 py-4 w-full ">
    <nav className=" container  bg-sky-700 text-white px-6 py-4 flex justify-between items-center mx-auto">
     <img src="../logo.png" alt="Logo" width={128} height={128} className="mb-0" />

      <div className="flex gap-2 items-center">       

        {user ? (
            <>
            <FaRegUserCircle className="text-2xl" /><span>{user.name.charAt(0).toUpperCase() + user.name.slice(1)}</span>

            <button
              onClick={handleLogout}
              className="bg-sky-900 text-white px-2 py-1 rounded-lg cursor-pointer ml-5">
              Logout
            </button>
            </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/signup">Signup</Link>
          </>
        )}
      </div>
      </nav>
      </div>
  );
}
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    router.push("/auth/login");
  };

  return (
    <nav className="bg-red-800 text-white py-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-extrabold tracking-wide hover:opacity-90 transition-opacity duration-300">
          Notes
        </Link>

        <div className="flex space-x-6 items-center">
          <Link href="/add" className="text-lg font-medium px-4 py-2 hover:bg-white hover:text-red-500 rounded-full transition-colors duration-300">
            Add Notes
          </Link>

          <Link href="/my-notes" className="text-lg font-medium px-4 py-2 hover:bg-white hover:text-red-500 rounded-full transition-colors duration-300">
            My Notes
          </Link>

          {!isLoggedIn ? (
            <Link href="/auth/login" className="text-lg font-medium px-4 py-2 bg-white text-red-600 rounded-full hover:bg-red-700 hover:text-white transition-all duration-300">
              Login
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="text-lg font-medium px-4 py-2 bg-white text-red-600 rounded-full hover:bg-red-700 hover:text-white transition-all duration-300"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

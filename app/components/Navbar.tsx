"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FaShoppingCart,
  FaHeart,
  FaFacebook,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

export default function Navbar() {
  const [search, setSearch] = useState("");

  return (
    <nav className="w-full bg-white shadow-md px-6 py-3 flex items-center justify-between">

      {/* Logo */}
      <h1 className="text-2xl font-bold">👜 Bag Store</h1>

      {/* Links */}
      <div className="flex gap-6 font-medium">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
         <Link href="/product">Product</Link>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search bags..."
        className="border px-3 py-1 rounded w-64"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Icons */}
      <div className="flex gap-4 items-center text-xl">

        <FaHeart className="cursor-pointer" />
        <FaShoppingCart className="cursor-pointer" />

        <FaFacebook className="text-blue-600 cursor-pointer" />
        <FaTwitter className="text-sky-500 cursor-pointer" />
        <FaInstagram className="text-pink-500 cursor-pointer" />

      </div>
    </nav>
  );
}
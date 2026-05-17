'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';

export default function Navbar() {
  const [search, setSearch] = useState('');

  return (
    <nav className="w-full bg-white shadow-md px-8 py-4 flex items-center justify-between">
      {/* Logo */}
      <Link href="/">
        <h1 className="text-3xl font-bold">👜 Bag Store</h1>
      </Link>

      {/* Links */}
      <div className="flex space-x-12 text-lg font-medium">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/product">Products</Link>
      </div>

      {/* Search & Icons */}
      <div className="flex items-center space-x-8">
        <input 
          type="text" 
          placeholder="Search..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-4 py-2 rounded-full" 
        />
        
        <div className="flex gap-5">
          <Link href="/wishlist">
            <FaHeart className="text-xl hover:text-red-500 transition" />
          </Link>
          <Link href="/cart">
            <FaShoppingCart className="text-xl hover:text-blue-600 transition" />
          </Link>
        </div>
      </div>
    </nav>
  );
}

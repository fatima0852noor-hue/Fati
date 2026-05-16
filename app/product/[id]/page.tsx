"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Fetch error:", error);
      }
    }

    if (id) fetchData();
  }, [id]);

  if (!product) {
    return (
      <p className="text-center p-20 text-xl font-semibold">
        Loading...
      </p>
    );
  }


return (
<div className="text-center rounded-lg shadow-lg max-w-4xl mx-auto bg-white px-6 md:px-20 py-10 ">

  <div className="flex flex-row items-center justify-between gap-10">

    {/* LEFT SIDE TEXT */}
    <div className="text-left flex-1">

      <h2 className="text-2xl font-bold mb-4">
        {product.title}
      </h2>

      <p className="text-lg text-orange-600 mb-4">
        Rs {Math.round(product.price * 280).toLocaleString()}
      </p>
      <p className="text-gray-600">
        {product.description}
      </p>

    </div>

    {/* RIGHT SIDE IMAGE */}
    <div className="flex justify-center flex-1">

      <img
        src={product.image}
        alt={product.title}
        className="w-32 h-32 object-contain"
      />

    </div>

  </div>

</div>

  );
}
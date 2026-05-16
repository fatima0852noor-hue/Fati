import Navbar from "../components/Navbar";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

async function getProducts(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
}

export default async function ProductPage() {
  const products = await getProducts();

  return (
    <div className="p-6">
      <Navbar />
      <h1 className="text-3xl font-bold text-center mb-8">
        Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="border rounded-xl shadow-lg p-4 hover:shadow-2xl transition duration-300"
          >
            {/* Product Image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-60 object-contain"
            />

            {/* Product Info */}
            <div className="mt-4">
              <h2 className="text-lg font-bold line-clamp-2 min-h-[56px]">
                {item.title}
              </h2>

              <p className="text-gray-500 mt-1 capitalize">
                {item.category}
              </p>

              <p className="text-xl font-semibold text-green-600 mt-2">
                ${item.price}
              </p>

              <p className="text-yellow-500 mt-1">
                ⭐ {item.rating.rate} ({item.rating.count} reviews)
              </p>

              {/* View Details Button */}
              <Link
                href={`product/${item.id}`}
                className="block mt-4"
              >
                <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
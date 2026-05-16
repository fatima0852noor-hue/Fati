import Link from "next/link";

export default function WishlistPage() {
  return (
    <div className="min-h-screen bg-pink-50 p-8">

      <h1 className="text-4xl font-bold text-center mb-10">
        My Wishlist ❤️
      </h1>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

        {/* CARD */}
        <div className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition">

          <img
            src="https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg"
            className="h-60 mx-auto object-contain"
          />

          <h2 className="text-xl font-bold mt-5">
            Mens Cotton Jacket
          </h2>

          <p className="text-green-600 text-2xl font-bold mt-3">
            $55
          </p>

          <button className="w-full mt-5 bg-black text-white py-3 rounded-2xl hover:bg-gray-800">
            Add To Cart
          </button>
        </div>

      </div>

      <div className="text-center mt-10">

        <Link
          href="/product"
          className="text-blue-600 hover:underline"
        >
          ← Back To Shopping
        </Link>

      </div>
    </div>
  );
}
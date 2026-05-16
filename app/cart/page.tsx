import Link from "next/link";

export default function CartPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center mb-10">
        Shopping Cart
      </h1>

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8">

        {/* PRODUCT */}
        <div className="flex flex-col md:flex-row items-center justify-between border-b pb-8 gap-6">

          <div className="flex items-center gap-6">

            <img
              src="https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg"
              className="h-40 object-contain"
            />

            <div>
              <h2 className="text-2xl font-bold">
                Backpack
              </h2>

              <p className="text-gray-500 mt-2">
                Quantity: 1
              </p>

              <p className="text-green-600 text-2xl font-bold mt-3">
                $109
              </p>
            </div>
          </div>

          <button className="bg-red-500 text-white px-5 py-2 rounded-xl hover:bg-red-600">
            Remove
          </button>
        </div>

        {/* TOTAL */}
        <div className="flex justify-between items-center mt-10">

          <h2 className="text-3xl font-bold">
            Total: $109
          </h2>

          <button className="bg-black text-white px-8 py-4 rounded-2xl hover:bg-gray-800">
            Checkout
          </button>
        </div>

        <div className="mt-8">
          <Link
            href="/product"
            className="text-blue-600 hover:underline"
          >
            ← Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
}
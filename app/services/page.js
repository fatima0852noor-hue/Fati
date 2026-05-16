import Navbar from "../components/Navbar";

export default function Services() {
  return (
    <div>
      <Navbar />
      <h1 className="text-center mt-10 text-3xl">Our Services</h1>
      <p className="text-center mt-4">
        Fast delivery, best quality, 24/7 support 🚀
      </p>
      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="text-center p-4 border rounded">
          <h2 className="text-xl font-semibold">Fast Delivery</h2>
          <p>Get your orders delivered quickly and efficiently.</p>
        </div>
        <div className="text-center p-4 border rounded">
          <h2 className="text-xl font-semibold">Best Quality</h2>
          <p>Top-notch products with guaranteed satisfaction.</p>
        </div>
        <div className="text-center p-4 border rounded">
          <h2 className="text-xl font-semibold">24/7 Support</h2>
          <p>Round-the-clock assistance whenever you need it.</p>
        </div>
        <div className="text-center p-4 border rounded">
          <h2 className="text-xl font-semibold">Custom Orders</h2>
          <p>Tailored solutions to meet your specific needs.</p>
        </div>
      </div>
    </div>
  );
}
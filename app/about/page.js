import Navbar from "../components/Navbar";

export default function About() {
  return (
    <div>
      <Navbar />
      <h1 className="text-center mt-10 text-3xl">About Us</h1>
      <p className="text-center mt-4">
        We sell high quality fashion bags 👜
      </p>
      <h2 className="text-center mt-10 text-2xl">Our Story</h2>
    </div>
  );
}
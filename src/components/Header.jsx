import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-xl backdrop-blur-md"
          : "bg-gradient-to-r from-blue-500/80 to-purple-500/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-white">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide">
          Video<span className="text-yellow-300">Hub</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <Link to="/" className="hover:text-yellow-300 transition">
            Home
          </Link>
          <Link to="/videos" className="hover:text-yellow-300 transition">
            Videos
          </Link>
          <a href="#" className="hover:text-yellow-300 transition">
            Pricing
          </a>

          <button className="bg-white text-blue-600 px-5 py-2 rounded-full font-semibold hover:bg-gray-100 transition shadow-md">
            Get Started
          </button>
        </nav>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gradient-to-rfrom-blue-600 to-purple-600 text-white px-6 py-4 space-y-4 shadow-lg">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/videos" onClick={() => setOpen(false)}>Videos</Link>
          <a href="#">Pricing</a>
          <button className="w-full bg-white text-blue-600 py-2 rounded-full font-semibold">
            Get Started
          </button>
        </div>
      )}
    </header>
  );
}

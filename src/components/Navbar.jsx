import { useState } from "react";
import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import cupp from "../assets/images/cup.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = (
    <>
      <Link
        to="/menu"
        className="transition duration-200 hover:text-[#204759]"
        onClick={() => setIsOpen(false)}
      >
        Our Menu
      </Link>
      <Link
        to="/shop"
        className="transition duration-200 hover:text-[#204759]"
        onClick={() => setIsOpen(false)}
      >
        Shop
      </Link>
      <Link
        to="/testimonials"
        className="transition duration-200 hover:text-[#204759]"
        onClick={() => setIsOpen(false)}
      >
        Testimonials
      </Link>
      <Link
        to="/gallery"
        className="transition duration-200 hover:text-[#204759]"
        onClick={() => setIsOpen(false)}
      >
        Gallery
      </Link>
    </>
  );

  return (
    <header
      className="sticky top-0 z-50 font-sans"
      style={{
        backgroundColor: "#F5EDDC",
        color: "#182B2B",
      }}
    >
      <div className="px-6 md:px-16 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold tracking-wider"
        >
          <img src={cupp} alt="cup" className="w-6 h-6 object-contain" />
          <span style={{ color: "#204759" }}>NUKKADCAFE</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-10 text-sm font-medium">
          {navLinks}
        </nav>

        {/* Desktop Right */}
        <div className="hidden md:flex items-center gap-4">
          <Search className="w-5 h-5 cursor-pointer transition hover:text-[#204759]" />
          <ShoppingCart className="w-5 h-5 cursor-pointer transition hover:text-[#204759]" />
          <Link
            to="/book-table"
            className="px-4 py-1.5 rounded-full text-sm font-medium transition duration-200"
            style={{
              border: "1.5px solid #182B2B",
              color: "#182B2B",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = "#182B2B";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#182B2B";
            }}
          >
            Book a Table
          </Link>
        </div>

        {/* Hamburger Icon */}
        <div className="md:hidden z-50">
          <button onClick={() => setIsOpen(true)} aria-label="Open menu">
            <Menu size={28} />
          </button>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-[#F5EDDC] z-50 transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out shadow-xl px-6 py-8`}
      >
        {/* Close Icon */}
        <div className="flex justify-end mb-6">
          <button onClick={() => setIsOpen(false)} aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        {/* Links */}
        <nav className="flex flex-col gap-4 text-sm font-medium">
          {navLinks}
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-4 mt-6">
          <Search className="w-5 h-5 cursor-pointer transition hover:text-[#204759]" />
          <ShoppingCart className="w-5 h-5 cursor-pointer transition hover:text-[#204759]" />
        </div>

        {/* Button */}
        <Link
          to="/book-table"
          className="mt-6 px-4 py-2 rounded-full text-sm font-medium transition duration-200 border border-[#182B2B] text-[#182B2B] block text-center"
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = "#182B2B";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "#182B2B";
          }}
          onClick={() => setIsOpen(false)}
        >
          Book a Table
        </Link>
      </div>
    </header>
  );
};

export default Navbar;

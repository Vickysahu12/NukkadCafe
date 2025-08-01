import React from "react";
import { Link } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection";

const Footer = () => {
  return (
    <AnimatedSection>
      <footer className="bg-[#e5decf] text-[#182B2B] py-10 px-6 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
          
          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Stay Up to Date</h3>
            <div className="flex border border-[#182B2B] rounded-md overflow-hidden">
              <input
                type="email"
                placeholder="john@example.com"
                className="flex-grow px-3 py-2 focus:outline-none bg-transparent"
              />
              <button className="bg-[#f4a259] px-5 text-white font-semibold hover:bg-[#d68639] transition">
                Submit
              </button>
            </div>
            <p className="text-sm text-gray-600">
              Subscribe to receive communication about our latest products, discount offerings and stories.
            </p>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-lg font-bold mb-3">Opening Hours</h3>
            <p className="text-sm">Monday - Friday: 07:00 AM - 08:00 PM</p>
            <p className="text-sm">Saturday - Sunday: 07:00 AM - 08:00 PM</p>
            <h4 className="text-lg font-bold mt-4">Location</h4>
            <p className="text-sm">
              Uptown branch, 456 Uptown Avenue, Uptown City, 20002
            </p>
          </div>

          {/* Home Links */}
          <div>
            <h3 className="text-lg font-bold mb-3">Home</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/menu">Our Menu</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/testimonials">Testimonials</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
            </ul>
          </div>

          {/* Orders & Support */}
          <div>
            <h3 className="text-lg font-bold mb-3">Orders & Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Shipping & Returns</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-bold mb-3">Social</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Twitter</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="max-w-7xl mx-auto mt-10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>© Copyright NukkadCafe 2025</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <a href="#">Privacy policy</a>
            <a href="#">Terms of use</a>
          </div>
        </div>
      </footer>
    </AnimatedSection>
  );
};

export default Footer;

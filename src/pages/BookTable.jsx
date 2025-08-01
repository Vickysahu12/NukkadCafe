import React from "react";
import cuuu from "../assets/images/friend.jpg";
import raa1 from "../assets/images/raa1.png";
import li from "../assets/images/li1.png";
import AnimatedSection from "../components/AnimatedSection";

const BookTable = () => {
  return (
    <AnimatedSection>
    <section className="bg-[#f5efdf] relative w-full px-6 py-16 lg:px-20 flex justify-center overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-[230px] w-full max-w-6xl relative z-10">
        
        {/* Left: Heading + Booking Form */}
        <div className="flex flex-col w-full max-w-[450px]">
          <div className="flex items-center justify-center lg:justify-start mb-6 relative">
            <h2 className="text-3xl font-bold text-[#182B2B]">
              Book A Table
            </h2>
            <img
              src={raa1}
              alt="Decoration"
              className="ml-4 w-16 lg:w-20 opacity-80 mix-blend-multiply pointer-events-none select-none"
            />
          </div>

          <div className="bg-[#fefaf5] border border-gray-300 rounded-xl shadow-md h-[550px] p-8 flex flex-col justify-between">
            <form className="flex flex-col justify-between h-full">
              <div className="space-y-5 overflow-y-auto">
                <div>
                  <label className="block font-semibold text-[#182B2B]">Name:</label>
                  <input
                    type="text"
                    placeholder="John"
                    className="w-full border-b border-gray-400 focus:outline-none bg-transparent py-2"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#182B2B]">Email:</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full border-b border-gray-400 focus:outline-none bg-transparent py-2"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-5">
                  <div className="w-full sm:w-1/2">
                    <label className="block font-semibold text-[#182B2B]">Date:</label>
                    <input
                      type="date"
                      className="w-full border-b border-gray-400 focus:outline-none bg-transparent py-2"
                    />
                  </div>
                  <div className="w-full sm:w-1/2">
                    <label className="block font-semibold text-[#182B2B]">Time:</label>
                    <input
                      type="time"
                      className="w-full border-b border-gray-400 focus:outline-none bg-transparent py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#182B2B]">Phone:</label>
                  <input
                    type="tel"
                    placeholder="+1(555) 123-4567"
                    className="w-full border-b border-gray-400 focus:outline-none bg-transparent py-2"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-[#182B2B]">Guests:</label>
                  <select className="w-full border-b border-gray-400 focus:outline-none bg-transparent py-2">
                    {[...Array(10)].map((_, i) => (
                      <option key={i} value={i + 1}>
                        {i + 1}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#f4a259] text-white py-3 rounded-md font-semibold text-lg shadow-md hover:bg-[#d68639] transition duration-300 mt-8"
              >
                Submit
              </button>
            </form>
          </div>
        </div>

        {/* Right: Main Image with decorative li */}
        <div className="relative w-full max-w-[450px] h-[450px] rounded-tl-[80px] shadow-md overflow-visible">
          <img
            src={cuuu}
            alt="Coffee Cheers"
            className="w-full h-full object-cover relative z-10 rounded-tl-[80px]"
          />
          {/* Decorative li - 70% outside, 30% inside */}
          <img
            src={li}
            alt="Leaf Decoration"
            className="absolute bottom-[-100px] right-[-100px] w-60 lg:w-80 opacity-85 mix-blend-multiply pointer-events-none select-none z-0"
          />
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
};

export default BookTable;

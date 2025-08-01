import React from "react";
import cafeImage from "../assets/images/cafeee.jpg"; 
import { Coffee, Users, Heart, Leaf } from "lucide-react"; 
import AnimatedSection from "../components/AnimatedSection";

const CommitmentSection = () => {
  return (
    <AnimatedSection>
    <section className="bg-[#f5eddc] w-full px-6 py-16 lg:px-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left: Image */}
        <div className="relative order-2 lg:order-1">
          <img
            src={cafeImage}
            alt="Aesthetic Cafe"
            className="rounded-3xl shadow-lg w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#f5eddc]/20 via-transparent to-[#f5eddc]/10 rounded-3xl"></div>
        </div>

        {/* Right: Content */}
        <div className="order-1 lg:order-2">
          <h2 className="text-4xl font-bold text-[#182B2B] mb-4 text-left">
            Our Commitment to Aesthetic Bliss
          </h2>
          <p className="text-lg text-[#555] italic mb-8 text-left">
            “More than just coffee — it’s an experience you’ll remember.”
          </p>

          {/* Features */}
          <div className="grid sm:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="bg-[#f4a259] text-white p-3 rounded-full shadow">
                <Leaf size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-[#182B2B]">Cozy Atmosphere</h3>
                <p className="text-sm text-gray-600 mt-1">
                  A warm and welcoming space designed for relaxation, with soft
                  lighting and a peaceful vibe.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-[#f4a259] text-white p-3 rounded-full shadow">
                <Coffee size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-[#182B2B]">Artisanal Coffee</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Handcrafted brews made from ethically sourced beans, roasted
                  to highlight their natural flavors.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-[#f4a259] text-white p-3 rounded-full shadow">
                <Users size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-[#182B2B]">Community Vibes</h3>
                <p className="text-sm text-gray-600 mt-1">
                  A place where friends meet, ideas flow, and creativity
                  thrives—our café belongs to the community.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-[#f4a259] text-white p-3 rounded-full shadow">
                <Heart size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-[#182B2B]">
                  Exceptional Service
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Our baristas aren’t just coffee makers—they’re passionate
                  storytellers, serving every cup with care.
                </p>
              </div>
            </div>
          </div>

          {/* Why Choose Us Box */}
          <div className="bg-[#fff8f0] p-6 rounded-2xl shadow-md mt-10 text-left">
            <h3 className="text-xl font-bold text-[#182B2B] mb-3">
              Why NukkadCafe?
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Because every cup tells a story — brewed with love, served with
              warmth, and enjoyed in an atmosphere designed for your soul.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-6 mt-10 text-center lg:text-left">
            <div>
              <h4 className="text-2xl font-bold text-[#f4a259]">500+</h4>
              <p className="text-sm text-gray-600">Happy Customers Daily</p>
            </div>
            <div>
              <h4 className="text-2xl font-bold text-[#f4a259]">20+</h4>
              <p className="text-sm text-gray-600">Specialty Brews</p>
            </div>
            <div>
              <h4 className="text-2xl font-bold text-[#f4a259]">10+</h4>
              <p className="text-sm text-gray-600">Years of Excellence</p>
            </div>
          </div>

          {/* Call-to-Action */}
          <div className="mt-10 flex justify-start">
            <a
              href="#book-table"
              className="px-6 py-3 rounded-full bg-[#f4a259] text-white font-semibold shadow-md hover:bg-[#d68639] transition duration-300"
            >
              Reserve Your Spot
            </a>
          </div>
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
};

export default CommitmentSection;

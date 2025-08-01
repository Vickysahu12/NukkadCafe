import React from "react";
import cup from "../assets/images/ci.png";
import bunes from "../assets/images/ruu.png";
import bun from '../assets/images/rig.jpg'
import cold from '../assets/images/cold.jpg'
import sand from '../assets/images/sand.jpg'
import choco from '../assets/images/choco.jpg'
import latte from '../assets/images/latte.jpg'
import salad from '../assets/images/salad.jpg'
import almon from '../assets/images/almon.jpg'
import cappuciono from '../assets/images/cappuciono.jpg'
import matcha from '../assets/images/matcha.jpg'
import AnimatedSection from "../components/AnimatedSection";

// Menu data
const menuItems = [
  {
    name: "Cold Brew",
    description: "Brewed slowly for a smooth.",
    price: "$3.00",
    image: cold,
  },
  {
    name: "Grilled Cheese",
    description: "It is a classic comfort food with melted cheddar.",
    price: "$3.55",
    image: sand,
  },
  {
    name: "Chocolate Cake",
    description: "A right and moist chocolate cake topped with creamy.",
    price: "$2.95",
    image: choco,
  },
  {
    name: "Latte",
    description: "Smooth and creamy.",
    price: "$2.15",
    image: latte,
    isNew: true,
  },
  {
    name: "Ceaser Salad",
    description: "Crisp romaine lettuce tossed with Ceaser dressing.",
    price: "$2.00",
    image: salad,
    isNew: true,
  },
  {
    name: "Matcha Latte",
    description: "A creamy and vibrant green tea.",
    price: "$1.80",
    image: matcha,
  },
  {
    name: "Espresso Delight",
    description: "A rich and bold espresso shot.",
    price: "$2.95",
    image: cappuciono,
  },
  {
    name: "Almon Croissant",
    description: "A butter, flaky croissant filled with a rich almond.",
    price: "$5.80",
    image: almon,
  },
];

const MenuSection = () => {
  return (
  <AnimatedSection>
    <section className="relative w-full bg-[#e5decf] px-6 py-20 overflow-hidden">
      {/* Decorative Background Images */}
      <img
        src={cup}
        alt="top left cup"
        className="absolute top-0 left-0 w-40 md:w-52 opacity-60 object-contain pointer-events-none z-0"
      />
      <img
        src={bunes}
        alt="top right cup"
        className="absolute top-0 right-7 w-40 md:w-52 opacity-60 object-contain pointer-events-none z-4"
      />
      <img
  src={bun}
  alt="bottom middle cup"
  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 md:w-52 opacity-60 object-contain pointer-events-none z-10"
/>


      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-[#182B2B] mb-4">Our Menu</h2>
          <p className="max-w-2xl mx-auto text-[#204759] text-base">
            Welcome to Nukkad Cafe & Co.! Here, we pride ourselves on offering a diverse selection of
            beverages and treats that cater to every taste.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {menuItems.map((item, idx) => (
            <div key={idx} className="flex items-start gap-4 w-full">
              {/* Left: Image with New badge */}
              <div className="relative min-w-[3.5rem]">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-contain" />
                {item.isNew && (
                  <span className="absolute -top-2 -right-2 text-xs bg-orange-400 text-white rounded-full px-2 py-0.5 shadow">
                    New
                  </span>
                )}
              </div>

              {/* Right: Text Info */}
              <div className="flex-1 border-b border-blue-200 pb-3">
                <div className="flex justify-between items-center font-semibold text-[#182B2B]">
                  <span className="truncate">{item.name}</span>
                  <span>{item.price}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-12 text-center">
          <button className="bg-[#ffb347] hover:bg-[#ffa534] px-6 py-2 rounded-full text-sm font-medium text-[#182B2B] transition duration-300">
            View Full Menu →
          </button>
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
};

export default MenuSection;

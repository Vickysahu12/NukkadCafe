import React from 'react';
import cup from '../assets/images/cup.png';
import beanShot from '../assets/images/b.png';
import croissant from '../assets/images/d.png';
import leaf from '../assets/images/leafs.jpg';
import bean from '../assets/images/bean.png';
import leaff from '../assets/images/leaff.png'
import AnimatedSection from '../components/AnimatedSection'


const HeroSection = () => {
  return (
    <AnimatedSection>
    <section className="relative bg-[#F5eddc] w-full px-6 py-25 lg:px-20 flex flex-col lg:flex-row items-center justify-between overflow-hidden">
      
      {/* Left Content */}
      <div className="max-w-xl z-20 text-center lg:text-left">
        <p className="text-sm text-[#204759] font-medium mb-2">10,000+ Happy Customers</p>

        <h1 className="text-4xl md:text-5xl font-extrabold text-[#182B2B] leading-tight">
          The Perfect Blend of<br />
          <span className="text-[#182B2B]">Aroma & Ambiance</span>
        </h1>

        <p className="mt-4 text-[#204759] text-base font-medium">
          We're committed to ethical sourcing and sustainable practices for a better coffee experience.
        </p>

        <button className="mt-6 px-6 py-3 rounded-full bg-[#F4A259] text-white font-semibold text-sm shadow-md hover:bg-[#d68639] transition duration-300">
          Explore Our Specials
        </button>
      </div>

      {/* Right Image */}
      <div className="mt-10 lg:mt-0 z-20 flex flex-col items-center">
        <div className="rounded-[24px] border-[3px] border-[#F4A259] p-1 relative shadow-lg">
          <img
            src={cup}
            alt="Main Coffee"
            className="rounded-[20px] max-w-[90vw] md:max-w-[500px] h-auto z-10 relative"
          />
        </div>
      </div>

      {/* Decorative floating elements */}
      <img src={leaf} alt="leaf" className="absolute top-5 left-4 w-16 opacity-10 rotate-[15deg]" />
      <img src={leaf} alt="leaf" className="absolute bottom-10 left-[35%] w-20 opacity-10 rotate-45" />
      <img src={leaf} alt="leaf" className="absolute top-[55%] left-[5%] w-14 opacity-10 rotate-[65deg]" />
      <img src={leaf} alt="leaf" className="absolute bottom-[10%] right-[10%] w-16 opacity-10 rotate-[30deg]" />
      

      <img src={bean} alt="bean" className="absolute top-[20%] right-[5%] w-14 opacity-10 rotate-[25deg]" />
      <img src={bean} alt="bean" className="absolute bottom-[20%] left-[10%] w-12 opacity-10 rotate-[-20deg]" />
      <img src={bean} alt="bean" className="absolute top-[70%] right-[25%] w-14 opacity-10 rotate-[50deg]" />
      <img src={leaff} alt='leaf' className='absolute bottom-[10%] right-[10%] w-16 opacity-10 rotate-[30deg]'/>

      <img src={croissant} alt="croissant" className="absolute top-[32%] right-[45%] w-[50px] opacity-30 rotate-[25deg]" />
      <img src={croissant} alt="croissant" className="absolute top-[65%] right-[15%] w-[60px] opacity-20 rotate-[60deg]" />

      <img src={beanShot} alt="bean shot" className="absolute bottom-[27%] left-[55%] w-[50px] opacity-25 rotate-[-30deg]" />
      <img src={beanShot} alt="bean shot" className="absolute top-[10%] left-[60%] w-[40px] opacity-25 rotate-[5deg]" />
      <img src={beanShot} alt="bean shot" className="absolute top-[75%] left-[45%] w-[30px] opacity-20 rotate-[15deg]" />
      
    </section>
    </AnimatedSection>
  );
};

export default HeroSection;

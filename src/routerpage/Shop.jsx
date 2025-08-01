import React from 'react'

const Shop = () => {
  return (
    <div className="min-h-screen bg-[#e5decf] flex flex-col items-center justify-center px-6 py-20">
      <h1 className="text-4xl font-bold text-[#182B2B] mb-4 text-center">
        🛍️ Shop Till You Drop (But First, Coffee) ☕
      </h1>
      <p className="text-lg text-gray-700 text-center max-w-2xl mb-8">
        Yo fam 👋, welcome to the <span className="font-semibold">Nukkad Cafe Shop</span> —  
        where every sip ☕ & bite 🍩 is more than just food, it’s a whole vibe 🔥.  
        Get ready to cop the goodies that scream <span className="text-[#f4a259]">aesthetic + taste goals</span>.  
      </p>
      <button className="bg-[#f4a259] text-white px-6 py-3 rounded-full shadow-md hover:bg-[#d68639] transition duration-300">
        🚀 Coming Soon – Stay Tuned!
      </button>
      <p className="mt-8 text-sm text-gray-600 italic">
        ✨ Psst… we’re cooking up something epic. The shop Website will be live soon.  
        Till then, sip back & relax 😎.
      </p>
    </div>
  )
}

export default Shop

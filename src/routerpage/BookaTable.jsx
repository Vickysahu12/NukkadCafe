import React from 'react'

const BookaTable = () => {
  return (
    <div className="min-h-screen bg-[#e5decf] flex flex-col items-center justify-center px-6 py-20">
      <h1 className="text-4xl font-bold text-[#182B2B] mb-4 text-center">
        🍽️ Pull Up a Chair, Bestie!
      </h1>
      <p className="text-lg text-gray-700 text-center max-w-2xl mb-8">
        No more “table full” drama 🚫 — your spot at 
        <span className="text-[#f4a259] font-semibold"> Nukkad Café </span> 
        is just one click away 💻✨.  
        Whether it’s a chai-date 🫶, a squad hangout 🎉,  
        or some solo vibing with coffee ☕ — we gotchu!  
      </p>

      <button className="bg-[#f4a259] text-white px-6 py-3 rounded-full shadow-md hover:bg-[#d68639] transition duration-300">
        🚀 Booking Opens Soon
      </button>

      <p className="mt-8 text-sm text-gray-600 italic text-center">
        Manifesting those café-core evenings 🌙☕💛.  
        Your perfect table is waiting — stay tuned! 🔥
      </p>
    </div>
  )
}

export default BookaTable

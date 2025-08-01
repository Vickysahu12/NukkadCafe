import React from 'react'

const Gallery = () => {
  return (
    <div className="min-h-screen bg-[#e5decf] flex flex-col items-center justify-center px-6 py-20">
      <h1 className="text-4xl font-bold text-[#182B2B] mb-4 text-center">
        📸 Insta-Worthy Vibes Only
      </h1>
      <p className="text-lg text-gray-700 text-center max-w-2xl mb-8">
        This ain’t just coffee, fam ☕ — it’s an <span className="text-[#f4a259] font-semibold">aesthetic overload</span>.  
        Think cozy corners, vibey lights, and a whole lotta mood ✨🔥.  
        Perfect for your next story or that feed-post flex 📲.
      </p>

      {/* Coming Soon CTA */}
      <button className="bg-[#f4a259] text-white px-6 py-3 rounded-full shadow-md hover:bg-[#d68639] transition duration-300">
        🎉 Coming Soon – Your Vibe Gallery
      </button>

      <p className="mt-8 text-sm text-gray-600 italic text-center">
        Till then… manifest those café-core vibes 🌿☕💛.  
        Can you picture it already? 👀
      </p>
    </div>
  )
}

export default Gallery

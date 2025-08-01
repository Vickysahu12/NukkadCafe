import React from 'react'

const Testimonial = () => {
  return (
    <div className="min-h-screen bg-[#e5decf] flex flex-col items-center justify-center px-6 py-20">
      <h1 className="text-4xl font-bold text-[#182B2B] mb-4 text-center">
        💬 Real Talk: What Our Fam Says
      </h1>
      <p className="text-lg text-gray-700 text-center max-w-2xl mb-8">
        No cap 🚀 — our vibes are unmatched. Don’t just take our word for it,  
        hear it from the <span className="text-[#f4a259] font-semibold">coolest coffee fam</span> out there.  
        Sippin’, chillin’, and vibin’ is the motto ☕✨.
      </p>

      {/* Coming Soon CTA */}
      <button className="bg-[#f4a259] text-white px-6 py-3 rounded-full shadow-md hover:bg-[#d68639] transition duration-300">
        🌟 Coming Soon – Stories That Hit Different
      </button>

      <p className="mt-8 text-sm text-gray-600 italic text-center">
        Until then, imagine this: laughter echoing, coffee brewing,  
        and your squad hyping you up 😎☕.  
      </p>
    </div>
  )
}

export default Testimonial

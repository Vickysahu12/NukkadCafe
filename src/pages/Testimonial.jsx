import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { Quote } from "lucide-react";
import day from "../assets/images/cif1.png";
import li from "../assets/images/li1.png"
import AnimatedSection from "../components/AnimatedSection";

const testimonials = [
  { name: "Sarah M", review: "Best coffee in town! The atmosphere is cozy and the baristas are super friendly. Highly recommend the iced latte! the ambience is reall pretty and aesthetic i tell everyone to come and join this cafe", image: "/images/user1.jpg" },
  { name: "David L", review: "Love this place for a quick coffee break. The service is fast and the pastries are delicious.the ambience is reall pretty and aesthetic i tell everyone to come and join this cafe", image: "/images/user2.jpg" },
  { name: "Maria S", review: "Perfect spot for catching up with friends. Coffee is always on point! the ambience is reall pretty and aesthetic i tell everyone to come and join this cafe", image: "/images/user3.jpg" },
  { name: "Alex P", review: "You can really taste the care in every cup. Highly impressed! the ambience is reall pretty and aesthetic i tell everyone to come and join this cafe", image: "/images/user4.jpg" },
  { name: "John K", review: "A truly aesthetic café! Perfect ambiance with soft lighting. the ambience is reall pretty and aesthetic i tell everyone to come and join this cafe", image: "/images/user5.jpg" },
  { name: "Emma T", review: "Their matcha latte is my absolute favorite. The staff always greets me warmly. the ambience is reall pretty and aesthetic i tell everyone to come and join this cafe", image: "/images/user6.jpg" },
  { name: "Chris R", review: "Beautiful décor and excellent coffee. Highly recommend! the ambience is reall pretty and aesthetic i tell everyone to come and join this cafe", image: "/images/user7.jpg" },
  { name: "Liam W", review: "Such a peaceful spot to relax and work. Coffee quality is unmatched. the ambience is reall pretty and aesthetic i tell everyone to come and join this cafe", image: "/images/user8.jpg" },
  { name: "Sophia B", review: "The desserts here are heavenly. Pairs perfectly with their cappuccino! the ambience is reall pretty and aesthetic i tell everyone to come and join this cafe", image: "/images/user9.jpg" },
  { name: "Ethan Z", review: "Friendly staff and cozy atmosphere. Always my go-to café. the ambience is reall pretty and aesthetic i tell everyone to come and join this cafe", image: "/images/user10.jpg" },
];

const TestimonialSection = () => {
  return (
    <AnimatedSection>
    <section className="bg-[#e5decf] w-full px-6 py-16 lg:px-20 relative overflow-hidden">
      {/* Decorative Image - Top Right */}
      <img
  src={day}
  alt="Coffee Day"
  className="absolute top-0 right-0 w-40 h-40 lg:w-56 lg:h-56 object-cover rounded-bl-[60px] opacity-80 mix-blend-multiply"
/>
<img
  src={li}
  alt="Coffee Day"
  className="absolute bottom-0 left-0 w-40 h-40 lg:w-56 lg:h-56 object-cover rounded-bl-[60px] opacity-80 mix-blend-multiply"
/>


      {/* Heading */}
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-4xl font-bold text-[#182B2B] mb-4">
          What Our Guests Have to Say
        </h2>
        <p className="max-w-2xl mx-auto text-[#204759] text-base mb-6">
          Read genuine reviews from our happy guests and discover why our café is the
          favorite spot for coffee lovers and food enthusiasts alike.
        </p>
        <button className="px-6 py-2 rounded-full bg-[#f4a259] text-white font-semibold text-sm shadow-md hover:bg-[#d68639] transition duration-300">
          Share Your Feedback
        </button>
      </div>

      {/* Swiper Carousel */}
      <Swiper
        modules={[Autoplay]}
        autoplay={{
          delay: 0, // continuous scrolling
          disableOnInteraction: false,
        }}
        speed={7000} // smooth speed
        loop={true}
        slidesPerView={1}
        spaceBetween={20}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 30 },
          1280: { slidesPerView: 4, spaceBetween: 35 },
        }}
        className="pb-10 relative z-10"
      >
        {testimonials.map((testimonial, index) => (
          <SwiperSlide key={index}>
            <div className="bg-[#fefaf5] border border-gray-300 rounded-xl shadow-md h-[280px] flex flex-col justify-between p-6 relative">
              {/* Quote Icon */}
              <Quote size={32} className="text-[#204759] opacity-70 mb-4" />

              {/* Review */}
              <p className="text-[#204759] text-sm leading-relaxed flex-1">
                "{testimonial.review}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-3 mt-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border border-gray-300"
                />
                <span className="font-semibold text-[#182B2B] text-base">
                  {testimonial.name}
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
    </AnimatedSection>
  );
};

export default TestimonialSection;

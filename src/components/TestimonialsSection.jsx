import React, { useState, useEffect, useRef } from "react";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Rohit Sharma",
    role: "Plot Buyer",
    image:
      "https://img.freepik.com/premium-photo/family-discussing-house-plans-rural-property_717577-20317.jpg",
    review:
      "Fortune Infraa helped me find the right plot within my budget. The entire process was smooth, and the documentation was clear and transparent. I feel confident about my investment.",
  },
  {
    id: 2,
    name: "Ananya Das",
    role: "Land Investor",
    image:
      "https://img.freepik.com/premium-photo/businessman-holding-coin-with-tree-growing-coins-tree-growing-stacked-coins-business-growth-concept-finance-investments_104677-735.jpg",
    review:
      "I was looking for a safe land investment, and Fortune Infraa guided me perfectly. The location selection and support during the purchase process were excellent.",
  },
];

export default function TestimonialSection() {
  const [current, setCurrent] = useState(0);
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const t = testimonials[current];

  return (
    <section
      ref={sectionRef}
      className={`bg-[#eef5f3] py-12 sm:py-16 px-4 transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {/* Heading */}
      <div className="max-w-7xl mx-auto text-center mb-8 sm:mb-10">
        <p className="text-blue-600 font-semibold tracking-widest uppercase text-xs sm:text-sm">
          Customer Reviews
        </p>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 relative inline-block">
          What Our Clients Say
          <span className="absolute left-1/2 -translate-x-1/2 top-7 sm:top-6 text-4xl sm:text-5xl text-gray-200 pointer-events-none">
            Testimonials
          </span>
        </h2>
      </div>

      {/* Slider */}
      <div className="relative max-w-6xl mx-auto">

        {/* LEFT ARROW */}
        <button
          onClick={prevSlide}
          className="absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 
                     bg-white shadow-md w-9 h-9 sm:w-12 sm:h-12 
                     rounded-full flex items-center justify-center z-10 
                     hover:scale-110 transition"
        >
          <FaChevronLeft size={14} />
        </button>

        {/* CARD */}
        <div
          className="bg-white rounded-2xl overflow-hidden shadow-lg 
                     flex flex-col md:flex-row
                     h-auto md:h-[380px]"
        >
          {/* IMAGE */}
          <div className="w-full md:w-1/2 h-52 sm:h-64 md:h-full overflow-hidden">
            <img
              src={t.image}
              alt={t.name}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>

          {/* CONTENT */}
          <div className="w-full md:w-1/2 p-5 sm:p-8 flex flex-col justify-between">

            <div>
              {/* Stars */}
              <div className="flex text-yellow-400 mb-3 sm:mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-500 italic leading-relaxed text-sm sm:text-base relative">
                <span className="text-3xl sm:text-4xl text-gray-300 absolute -left-3 -top-3">
                  “
                </span>
                {t.review}
                <span className="text-3xl sm:text-4xl text-gray-300 ml-1">
                  ”
                </span>
              </p>
            </div>

            {/* NAME */}
            <div className="mt-4">
              <h3 className="text-base sm:text-lg font-semibold">
                {t.name}
              </h3>
              <p className="text-blue-600 text-xs sm:text-sm mt-1">
                • {t.role}
              </p>
            </div>

          </div>
        </div>

        {/* RIGHT ARROW */}
        <button
          onClick={nextSlide}
          className="absolute -right-2 sm:-right-5 top-1/2 -translate-y-1/2 
                     bg-white shadow-md w-9 h-9 sm:w-12 sm:h-12 
                     rounded-full flex items-center justify-center z-10 
                     hover:scale-110 transition"
        >
          <FaChevronRight size={14} />
        </button>

      </div>
    </section>
  );
}
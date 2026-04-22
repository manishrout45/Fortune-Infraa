import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  const headings = [
    "Find Your Perfect Plot for a Better Future",
    "Invest Smartly in Premium Land Opportunities",
    "Secure Your Future with Trusted Land Deals",
    "Own Land Today, Build Your Dreams Tomorrow",
  ];

  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // fade out

      setTimeout(() => {
        setIndex((prev) => (prev + 1) % headings.length);
        setFade(true); // fade in
      }, 300); // transition time

    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/premium-photo/panoramic-view-green-landscape-aerial-view-green-ecology-landscape-with-trees_1104123-1840.jpg')",
        }}
      ></div>

      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">

        {/* 🔥 Animated Heading */}
        <h1
          className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight transition-all duration-500 ${
            fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {headings[index]}
        </h1>

        {/* Static Paragraph */}
        <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-200 max-w-2xl mx-auto">
          Premium residential & commercial plots in prime locations. Invest smartly, build your dream home, and secure your future.
        </p>

        {/* CTA */}
        <div className="mt-8 flex justify-center">
          <Link to="/contact">
            <button className="relative px-8 py-3 bg-[#08b0ed] text-white font-semibold rounded-md overflow-hidden group/btn">
              <span className="absolute inset-0 bg-black/20 scale-x-0 group-hover/btn:scale-x-100 origin-left transition-transform duration-300"></span>
              <span className="relative z-10">Book Site Visit</span>
            </button>
          </Link>
        </div>

      </div>

      {/* Curve */}
       <div className="absolute bottom-0 left-0 w-full"> 
        <svg viewBox="0 0 1440 150" className="w-full h-[80px] md:h-[120px]" preserveAspectRatio="none" > 
          <path fill="#ffffff" d="M0,0 C360,150 1080,150 1440,0 L1440,150 L0,150 Z" ></path> 
        </svg> 
       </div>
    </section>
  );
}
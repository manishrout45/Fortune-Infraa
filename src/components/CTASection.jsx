import React from "react";

const CTASection = () => {
  return (
    <section className="relative bg-[#e9f1f1] overflow-hidden group">

      {/* Shape 1 */}
      <div className="absolute left-4 sm:left-10 top-6 sm:top-10 w-28 sm:w-40 h-28 sm:h-40 bg-blue-400 rounded-full opacity-40 
                      transition-transform duration-500 ease-out
                      group-hover:-translate-x-3 group-hover:-translate-y-3"></div>

      {/* Shape 2 */}
      <div className="absolute right-4 sm:right-20 top-10 sm:top-16 w-36 sm:w-48 h-36 sm:h-48 bg-blue-200 rounded-full opacity-30 
                      transition-transform duration-500 ease-out
                      group-hover:translate-x-4 group-hover:translate-y-4"></div>

      {/* Dot Pattern */}
      <div className="absolute left-[10%] sm:left-[30%] top-10 sm:top-12 grid grid-cols-6 gap-1 sm:gap-2 opacity-40
                      transition-transform duration-500 ease-out
                      group-hover:-translate-y-2 group-hover:translate-x-2">
        {[...Array(24)].map((_, i) => (
          <span key={i} className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-blue-950 rounded-full"></span>
        ))}
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 
                      flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 text-center lg:text-left">

        {/* Left Image */}
        <div className="flex-shrink-0 transition-transform duration-500 group-hover:-translate-y-2">
          <img
            src="/assets/images/Worker.png"
            alt="agent"
            className="w-28 sm:w-40 md:w-52 lg:w-64 object-contain mx-auto lg:mx-0"
          />
        </div>

        {/* Text */}
        <div className="max-w-xl px-2 sm:px-0">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3">
            Find the Perfect Land for Your Future
          </h2>

          <p className="text-gray-500 text-sm sm:text-base">
            Explore premium land opportunities with clear documentation, great locations, and strong investment potential.
          </p>
        </div>

        {/* Button */}
        <div>
          <button className="relative px-5 sm:px-6 py-2.5 sm:py-3 bg-[#08b0ed] text-white font-semibold rounded-md overflow-hidden group/btn text-sm sm:text-base">
            
            {/* Hover Overlay */}
            <span className="absolute inset-0 bg-[#08a5de] scale-x-0 
                             group-hover/btn:scale-x-100 origin-left 
                             transition-transform duration-300"></span>

            <span className="relative z-10">Contact Us</span>
          </button>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="absolute bottom-4 sm:bottom-6 left-0 w-full opacity-20 text-center text-[10px] sm:text-xs text-gray-400 pb-2">
        ─────────────────────────────────────────────
      </div>

    </section>
  );
};

export default CTASection;
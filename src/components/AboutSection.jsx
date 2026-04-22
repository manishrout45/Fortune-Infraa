import React, { useEffect, useRef, useState } from "react";
import { FaBuilding, FaHome } from "react-icons/fa";

export default function AboutSection() {
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  const [topVisible, setTopVisible] = useState(false);
  const [bottomVisible, setBottomVisible] = useState(false);

  useEffect(() => {
    const topObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTopVisible(true);
      },
      { threshold: 0.3 }
    );

    const bottomObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setBottomVisible(true);
      },
      { threshold: 0.3 }
    );

    if (topRef.current) topObserver.observe(topRef.current);
    if (bottomRef.current) bottomObserver.observe(bottomRef.current);

    return () => {
      topObserver.disconnect();
      bottomObserver.disconnect();
    };
  }, []);

  return (
    <section className="bg-white py-16 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* ================= TOP SECTION ================= */}
        <div ref={topRef} className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Image */}
          <div
            className={`w-full h-[300px] md:h-[400px] transition-all duration-700 ease-out ${
              topVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <img
              src="https://img.freepik.com/premium-photo/land-plot-aerial-view-top-view-land-green-field-agriculture-plant-with-pins-pin-location-icon-housing-subdivision-residential-development-owned-sale-rent-buy-investment_1033579-107320.jpg"
              alt="about"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>

          {/* Right Content */}
          <div
            className={`transition-all duration-700 ease-out ${
              topVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <p className="text-blue-600 uppercase tracking-widest text-sm font-semibold mb-2">
              About Fortune Infraa
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Your Trusted Partner in Premium Land Investments
            </h2>

            <p className="text-gray-500 mb-6">
              Fortune Infraa specializes in offering premium residential and commercial plots 
              in fast-growing locations with clear documentation and high future value.
            </p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-6">

              <div className="flex items-start gap-3">
                <FaBuilding className="text-[#08b0ed] text-lg sm:text-xl md:text-2xl flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
                    Premium Plots
                  </h4>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    Well-planned plots in prime locations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FaHome className="text-[#08b0ed] text-lg sm:text-xl md:text-2xl flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
                    Clear Documentation
                  </h4>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    100% verified land with transparent paperwork.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ================= BOTTOM SECTION ================= */}
        <div
          ref={bottomRef}
          className="grid md:grid-cols-2 gap-10 items-center"
        >

          {/* Left Content */}
          <div
            className={`transition-all duration-700 ease-out ${
              bottomVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <p className="text-blue-600 uppercase tracking-widest text-sm font-semibold mb-2">
              Our Strength
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Delivering Value Through Strategic Land Opportunities
            </h2>

            <p className="text-gray-500 mb-6">
              We focus on providing high-growth land opportunities with excellent connectivity, 
              future development potential, and affordable pricing.
            </p>

            {/* ✅ PROGRESS BARS (ADDED BACK) */}
            <div className="space-y-6">

              {/* Progress 1 */}
              <div>
                <div className="flex justify-between mb-1 text-sm font-medium">
                  <span>Location Advantage</span>
                  <span>90%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-[#08b0ed] rounded-full transition-all duration-1000 ${
                      bottomVisible ? "w-[90%]" : "w-0"
                    }`}
                  ></div>
                </div>
              </div>

              {/* Progress 2 */}
              <div>
                <div className="flex justify-between mb-1 text-sm font-medium">
                  <span>Legal Verification</span>
                  <span>100%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-[#08b0ed] rounded-full transition-all duration-1000 ${
                      bottomVisible ? "w-[100%]" : "w-0"
                    }`}
                  ></div>
                </div>
              </div>

              <p className="mt-4 text-sm text-gray-600">
                ✔ DTCP / RERA Approved Projects <br />
                ✔ Prime Locations with High Growth Potential <br />
                ✔ Easy EMI & Flexible Payment Options
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div
            className={`relative w-full h-[300px] md:h-[400px] transition-all duration-700 ease-out ${
              bottomVisible
                ? "opacity-100 scale-100"
                : "opacity-0 scale-95"
            }`}
          >
            <img
              src="/assets/images/plot.png"
              alt="plot"
              className="w-full h-full object-cover rounded-lg"
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src="/assets/images/MapPin.png"
                alt="Location Pin"
                className="w-40 h-40 animate-bounce"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
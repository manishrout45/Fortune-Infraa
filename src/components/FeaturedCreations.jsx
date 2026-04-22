import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const galleryData = [
  {
    title: "Residential Land Plots",
    stage: "Ready for Site Visit",
    img: "https://img.freepik.com/free-photo/two-teen-student-walking-talking-about-study-after-school_1150-4657.jpg",
  },
  {
    title: "Premium Plot Layout",
    stage: "Layout Planning & Development",
    img: "https://img.freepik.com/premium-photo/digital-map-network-overlay-aerial-farmland-with-yellow-location-pins_168750-846.jpg",
  },
  {
    title: "Investment Friendly Plots",
    stage: "High Growth Potential Areas",
    img: "https://img.freepik.com/premium-photo/little-house-with-small-car-earth-green-grass_42251-526.jpg",
  },
  {
    title: "Open Land Spaces",
    stage: "Available for Development",
    img: "https://img.freepik.com/premium-photo/aerial-view-lush-green-rice-fields-with-beautiful-landscape-nature-agriculture_1132312-10256.jpg",
  },
  {
    title: "Future Ready Plots",
    stage: "Clear Documentation",
    img: "https://img.freepik.com/free-photo/road-with-trees-around_1127-2249.jpg",
  },
  {
    title: "Smart Investment Land",
    stage: "Flexible Purchase Options",
    img: "https://img.freepik.com/premium-photo/innovative-smart-agriculture-aerial-view-global-sustainability_1299106-33937.jpg",
  },
];

export default function FeaturedCreations() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden"
    >
      <div className="max-w-7xl px-4 mx-auto">

        {/* SECTION TITLE */}
        <div
  className={`text-center mb-14 relative transition-all duration-700 ${
    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
  }`}
>
  <p className="text-blue-600 font-semibold tracking-widest uppercase text-sm">
    Fortune Infraa
  </p>

  {/* Wrapper for stacking */}
  <div className="relative inline-block">

    {/* Background Text */}
    <span className="absolute left-1/2 -translate-x-1/2 top-14 sm:top-8 md:top-6 
                     text-6xl md:text-7xl text-gray-200 font-bold 
                     opacity-40 pointer-events-none whitespace-nowrap z-0">
      Projects
    </span>

    {/* Main Heading */}
    <h2 className="relative z-10 text-3xl md:text-5xl font-bold mt-3 text-gray-900">
      Explore Our Land Opportunities
    </h2>

  </div>
</div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {/* PROJECT CARDS */}
          {galleryData.map((item, index) => (
            <div
              key={index}
              className={`relative group rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-700 bg-white
              ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              {/* IMAGE */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>

                {/* BADGE */}
                <div className="absolute top-4 left-4 bg-white/90 text-gray-800 text-xs px-3 py-1 rounded-full font-medium">
                  {item.stage}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#08b0ed] transition">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 mt-1">
                  {item.stage}
                </p>

                <button className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-800 transition underline">
                  View Details →
                </button>
              </div>
            </div>
          ))}

          {/* CTA CARD */}
          <div
            className={`md:col-span-2 lg:col-span-2 relative rounded-xl overflow-hidden group transition-all duration-700 ${
              visible
                ? "opacity-100 scale-100"
                : "opacity-0 scale-95"
            }`}
            style={{ transitionDelay: "500ms" }}
          >
            <img
              src="https://img.freepik.com/free-photo/large-buildings-view-from-field_1112-635.jpg"
              className="w-full h-full object-cover min-h-[320px] group-hover:scale-105 transition-transform duration-700"
              alt="CTA"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20 flex flex-col items-start justify-center p-10 text-white">

              <p className="text-[#08b0ed] tracking-widest text-sm uppercase mb-3">
                Start Your Investment Journey
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
                Find the Right Land <br /> for Your Future
              </h2>

              <Link to="/contact">
                <button className="relative px-6 py-3 bg-[#08b0ed] text-white text-sm font-medium rounded-md overflow-hidden group/btn shadow-lg">

                  <span className="absolute inset-0 bg-[#08a5de] scale-x-0 
                                   group-hover/btn:scale-x-100 origin-left 
                                   transition-transform duration-300"></span>

                  <span className="relative z-10">
                    Contact Us
                  </span>

                </button>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
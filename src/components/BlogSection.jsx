import React, { useEffect, useRef, useState } from "react";
import { FaUserAlt } from "react-icons/fa";

const blogs = [
  {
    id: 1,
    title: "5 Important Checks Before Buying a Plot",
    image: "https://img.freepik.com/premium-photo/inspector-engineer-builder-contractor-checking-list-into-clipboard-review-inspection_1152821-5182.jpg",
    date: "16",
    month: "APR",
  },
  {
    id: 2,
    title: "Land Investment vs Property: What’s Better?",
    image: "https://img.freepik.com/premium-photo/rising-home-sales-real-estate-prices-housing-market-growth-signal-demand-increase_72572-11839.jpg",
    date: "18",
    month: "APR",
  },
  {
    id: 3,
    title: "How to Choose the Best Location for Your Plot",
    image: "https://img.freepik.com/premium-photo/land-plot-with-nature-landscape-location-pin_926199-3916960.jpg",
    date: "20",
    month: "APR",
  },
];

export default function BlogSection() {
  const sectionRef = useRef(null);
  const [visibleCards, setVisibleCards] = useState([]);

  useEffect(() => {
    const elements = sectionRef.current.querySelectorAll(".blog-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = entry.target.getAttribute("data-index");
            setVisibleCards((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.2 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gray-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-12 relative">
          <p className="text-blue-600 font-semibold tracking-widest uppercase text-sm">
            Our Blog
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-gray-900 text-center">
            Land Insights & Investment Tips

            {/* Background text BELOW with responsive spacing */}
            <span className="block -mt-2 sm:mt-2 md:-mt-2 text-4xl sm:text-5xl md:text-6xl text-gray-200 font-bold leading-none">
              Blog
            </span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {blogs.map((blog, index) => {
            const isVisible = visibleCards.includes(index.toString());

            return (
              <div
                key={blog.id}
                data-index={index}
                className={`blog-card bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-500 overflow-hidden transform ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: `${index * 150}ms`,
                }}
              >

                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-60 object-cover transition-transform duration-700 hover:scale-110"
                  />

                  {/* Date Badge */}
                  <div className="absolute top-4 left-4 bg-[#08b0ed] text-white text-center px-3 py-2 rounded-lg leading-tight shadow-md">
                    <p className="text-lg font-bold">{blog.date}</p>
                    <p className="text-xs">{blog.month}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <FaUserAlt className="text-[#08b0ed]" /> Fortune Infraa
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-gray-800 leading-snug hover:text-[#08b0ed] transition">
                    {blog.title}
                  </h3>

                  {/* Button */}
                  <button className="mt-4 text-[#08b0ed] font-medium hover:underline">
                    Read More →
                  </button>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
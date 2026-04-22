import { FaPlay, FaCheck } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";

const WhyChooseUs = () => {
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

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#f5f7f7] py-16 overflow-hidden group"
    >
      {/* Background City */}
      <div
        className={`absolute bottom-0 right-0 opacity-20 hidden md:block
        transition-all duration-700 ease-out
        ${
          visible
            ? "translate-x-0 translate-y-0 opacity-20"
            : "translate-x-10 translate-y-6 opacity-0"
        }
        group-hover:translate-x-4 group-hover:translate-y-2`}
      >
        <img
          src="/assets/images/home-line-illustration.png"
          alt="city"
          className="w-[400px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* LEFT IMAGE */}
        <div
          className={`relative flex justify-center items-center transition-all duration-700 ease-out ${
            visible
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-10"
          }`}
        >

          {/* BLUE SHAPE */}
          <div className="absolute -left-2 -top-5 w-[70%] h-[110%] 
                          bg-[#08b0ed] clip-path-slant z-0">
          </div>

          {/* IMAGE */}
          <div className="relative w-full max-w-[500px] z-10">
            <img
              src="https://img.freepik.com/premium-photo/agricultural-land-advertisement-industrial-use-sale-agricultural-land-industrial-use-banners-agricultural-land_43780-8392.jpg"
              alt="property"
              className="rounded-md w-full h-[320px] sm:h-[420px] object-cover shadow-md"
            />

            {/* PLAY BUTTON */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex items-center justify-center">

                <span className="absolute w-16 h-16 rounded-full bg-white/40 animate-ping"></span>
                <span className="absolute w-16 h-16 rounded-full bg-white/30 animate-ping [animation-delay:0.4s]"></span>

                <div className="w-14 h-14 flex items-center justify-center bg-white rounded-full shadow-lg cursor-pointer hover:scale-105 transition">
                  <FaPlay className="text-blue-500 ml-[2px]" />
                </div>
              </div>
            </div>
          </div>

          {/* DOTS */}
          <div className="absolute -top-8 left-6 grid grid-cols-6 gap-2 opacity-40 z-10 group-hover:-translate-x-2 group-hover:-translate-y-2 transition">
            {[...Array(18)].map((_, i) => (
              <span key={i} className="w-2 h-2 bg-blue-950 rounded-full"></span>
            ))}
          </div>

          {/* WAVES */}
          <div className="absolute -bottom-6 left-16 flex gap-2 z-10 group-hover:translate-x-3 group-hover:translate-y-2 transition">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="w-6 h-1 bg-blue-950 rounded-full"></span>
            ))}
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div
          className={`transition-all duration-700 ease-out delay-200 ${
            visible
              ? "opacity-100 translate-x-0"
              : "opacity-0 translate-x-10"
          }`}
        >
          <p className="text-blue-600 text-sm font-semibold tracking-wide mb-2">
            WHY CHOOSE OUR PLOTS
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug mb-4">
            Smart Land Investment <br />
            for Your Future
          </h2>

          <p className="text-gray-500 mb-6">
            We provide well-located land options with clear documentation,
            future growth potential, and secure investment opportunities.
            Ideal for building your home or growing your assets.
          </p>

          <ul className="space-y-3 mb-6">
            {[
              "Prime & developing locations",
              "100% legally verified plots",
              "High growth investment potential",
              "Flexible payment options",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-700">
                <FaCheck className="text-blue-500 text-sm" />
                {item}
              </li>
            ))}
          </ul>

          <button className="relative px-6 py-3 bg-[#08b0ed] text-white font-medium rounded-md overflow-hidden group/btn">

            <span className="absolute inset-0 bg-[#08a5de] scale-x-0 
                             group-hover/btn:scale-x-100 origin-left 
                             transition-transform duration-300"></span>

            <span className="relative z-10">
              Book Site Visit
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
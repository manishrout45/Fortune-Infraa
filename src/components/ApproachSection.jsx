import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const steps = [
  {
    id: 1,
    title: "Requirement Consultation",
    desc: "We understand your budget, location preference, and investment goals to help you find the most suitable land options.",
    img: "https://img.freepik.com/premium-photo/indian-man-woman-look-house-with-smile_768688-319.jpg",
  },
  {
    id: 2,
    title: "Plot Selection",
    desc: "Explore available land options based on your needs, including residential and investment-friendly plots in developing areas.",
    img: "https://img.freepik.com/free-photo/nature-landscape-with-hand-holding-frame_23-2149389988.jpg",
  },
  {
    id: 3,
    title: "Site Visit & Verification",
    desc: "Visit the site to evaluate location, surroundings, and future potential while we assist with all necessary details.",
    img: "https://img.freepik.com/premium-photo/two-surveyors-using-laptop-equipment-construction-site_1294789-7523.jpg",
  },
  {
    id: 4,
    title: "Documentation & Registration",
    desc: "We guide you through clear documentation and a smooth registration process to ensure a safe and secure land purchase.",
    img: "https://img.freepik.com/premium-photo/architectsengineer-team-discussing-together-blueprint-new-construction-project-office-architectsengineer-workplace-concept_774935-7342.jpg",
  },
];

const ApproachSection = () => {
  const sectionRef = useRef(null);
  const [visibleSteps, setVisibleSteps] = useState([]);

  useEffect(() => {
    const elements = sectionRef.current.querySelectorAll(".step-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = entry.target.getAttribute("data-index");
            setVisibleSteps((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.25 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-b from-blue-950 to-blue-900 text-white px-4 md:px-8 lg:px-16 overflow-hidden"
    >
      {/* HEADER */}
      <div className="text-center mb-16 relative">
        <p className="text-blue-600 font-semibold tracking-widest uppercase text-sm">
          Our Work Process
        </p>

        <h2 className="text-3xl sm:text-5xl font-bold mt-3 relative inline-block">
          How We Help You Own the Right Land

          <span className="absolute left-1/2 -translate-x-1/2 top-10 md:top-14 text-6xl md:text-7xl text-white/10 font-bold whitespace-nowrap">
            Process
          </span>
        </h2>
      </div>

      {/* TIMELINE */}
      <div className="relative max-w-5xl mx-auto">

        {/* vertical line */}
        <div className="absolute left-1/2 top-0 h-full w-[2px] bg-white/10 transform -translate-x-1/2"></div>

        <div className="space-y-16">
          {steps.map((step, index) => {
            const isVisible = visibleSteps.includes(index.toString());

            return (
              <div
                key={step.id}
                data-index={index}
                className={`step-item flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* CONTENT */}
                <div
                  className={`w-full md:w-1/2 transition-all duration-700 ease-out ${
                    isVisible
                      ? "opacity-100 translate-x-0"
                      : index % 2 === 0
                      ? "opacity-0 -translate-x-12"
                      : "opacity-0 translate-x-12"
                  }`}
                >
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-lg hover:scale-[1.03] transition duration-500">
                    <span className="text-[#08b0ed] font-bold text-sm">
                      STEP {step.id}
                    </span>

                    <h3 className="text-xl font-semibold mt-2">
                      {step.title}
                    </h3>

                    <p className="text-white/70 text-sm mt-2 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>

                {/* CENTER DOT */}
                <div
                  className={`relative flex items-center justify-center w-10 h-10 transition-all duration-700 ${
                    isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
                  }`}
                >
                  <div className="w-4 h-4 bg-[#08b0ed] rounded-full shadow-lg z-10"></div>
                  <div className="absolute w-10 h-10 bg-[#08b0ed]/20 rounded-full animate-ping"></div>
                </div>

                {/* IMAGE */}
                <div
                  className={`w-full md:w-1/2 transition-all duration-700 ease-out ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-10"
                  }`}
                >
                  <img
                    src={step.img}
                    alt={step.title}
                    className="w-full h-60 object-cover rounded-xl shadow-lg hover:scale-105 transition duration-500"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-16 text-center">
        <Link to="/contact">
          <button className="relative px-7 py-3 bg-[#08b0ed] text-white font-medium rounded-md overflow-hidden group/btn shadow-lg">
            <span className="absolute inset-0 bg-[#08a5de] scale-x-0 
              group-hover/btn:scale-x-100 origin-left 
              transition-transform duration-300"></span>

            <span className="relative z-10">
              Book a Site Visit
            </span>
          </button>
        </Link>
      </div>
    </section>
  );
};

export default ApproachSection;
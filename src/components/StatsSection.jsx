import { useEffect, useRef, useState } from "react";

const statsData = [
  { value: 95, label: "Plots Successfully Sold" },
  { value: 86, label: "Acres of Land Developed" },
  { value: 100, label: "Verified Legal Documentation" },
  { value: 94, label: "Customer Satisfaction Rate" },
];

export default function StatsSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-blue-950 py-20 text-white overflow-hidden"
    >
      {/* Background */}
      <div className="absolute -bottom-20 left-0 w-full opacity-20 pointer-events-none">
        <img
          src="/assets/images/plot-bg2.png"
          alt="bg"
          className="w-full object-cover"
        />
      </div>

      {/* Heading */}
      <div
        className={`relative z-10 text-center mb-16 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <h2 className="text-3xl md:text-4xl font-bold">
          Land Investment Insights
        </h2>
        <p className="text-gray-300 mt-2">
          Delivering trusted plots with strong growth potential and secure ownership
        </p>
      </div>

      {/* Stats */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 px-6">
        {statsData.map((item, index) => (
          <CounterCircle
            key={index}
            value={item.value}
            label={item.label}
            start={visible}
            delay={index * 200} // stagger animation
          />
        ))}
      </div>
    </section>
  );
}

function CounterCircle({ value, label, start, delay }) {
  const [count, setCount] = useState(0);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (!start) return;

    const timeout = setTimeout(() => {
      let startTime = null;
      const duration = 1800;

      const easeOut = (t) => 1 - Math.pow(1 - t, 3);

      const animateCount = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const progressRatio = Math.min(progress / duration, 1);

        const eased = easeOut(progressRatio);
        const current = Math.floor(eased * value);

        setCount(current);

        if (progressRatio < 1) {
          requestAnimationFrame(animateCount);
        } else {
          setCount(value);
          setAnimate(false);
        }
      };

      setAnimate(true);
      requestAnimationFrame(animateCount);
    }, delay);

    return () => clearTimeout(timeout);
  }, [start, value, delay]);

  return (
    <div className="flex flex-col items-center group cursor-pointer">

      {/* Circle */}
      <div className="relative w-40 h-40 flex items-center justify-center">

        {/* OUTER RING */}
        <div className="absolute inset-0 rounded-full p-[2px]
                        bg-[conic-gradient(from_0deg,#08b0ed,transparent,transparent)]
                        transition-transform duration-700 ease-out
                        group-hover:rotate-180">
          <div className="w-full h-full rounded-full bg-blue-950"></div>
        </div>

        {/* MIDDLE RING */}
        <div className="absolute inset-3 rounded-full p-[2px]
                        bg-[conic-gradient(from_180deg,transparent,#08b0ed,transparent)]
                        transition-transform duration-700 ease-out
                        group-hover:-rotate-180">
          <div className="w-full h-full rounded-full bg-blue-950"></div>
        </div>

        {/* INNER */}
        <div
          className={`absolute inset-6 rounded-full bg-white/10 backdrop-blur-md 
                      flex items-center justify-center shadow-inner
                      transition-all duration-500
                      ${
                        animate
                          ? "scale-110 shadow-[0_0_25px_rgba(8,176,237,0.5)]"
                          : "scale-100"
                      }`}
        >
          <h3 className="text-4xl font-bold">{count}%</h3>
        </div>
      </div>

      {/* Label */}
      <p className="mt-4 text-gray-300 text-sm text-center">
        {label}
      </p>
    </div>
  );
}
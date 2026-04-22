import { FaPlay } from "react-icons/fa";

const ScrollPromo = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center">

      {/* Fixed Background */}
      <div
        className="fixed top-0 left-0 w-full h-screen bg-cover bg-center -z-10"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/free-photo/beautiful-landscape-high-angle_23-2149721826.jpg?uid=R162123361&ga=GA1.1.1312737827.1743758138&semt=ais_hybrid&w=740&q=80')",
        }}
      ></div>

      {/* Light Overlay */}
      <div className="fixed top-0 left-0 w-full h-screen bg-white/60 -z-10"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex items-center justify-between">

        {/* Left Card */}
        <div className="bg-white p-6 sm:p-8 shadow-md max-w-md">

          <p className="text-blue-600 text-xs font-semibold tracking-wide mb-3">
            EXPLORE OUR PLOTS
          </p>

          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 leading-snug mb-5">
            Discover Premium Plots <br />
            in Berhampur
          </h1>

          {/* Play Button with Waves */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center">

              {/* Waves */}
              <span className="absolute w-14 h-14 rounded-full bg-blue-400 opacity-40 animate-ping"></span>
              <span className="absolute w-14 h-14 rounded-full bg-blue-400 opacity-30 animate-ping [animation-delay:0.4s]"></span>
              <span className="absolute w-14 h-14 rounded-full bg-blue-400 opacity-20 animate-ping [animation-delay:0.8s]"></span>

              {/* Button */}
              <div className="relative w-12 h-12 flex items-center justify-center bg-[#08b0ed] text-white rounded-full shadow-md cursor-pointer hover:scale-105 transition">
                <FaPlay className="ml-[2px] text-xs" />
              </div>
            </div>

            <span className="text-gray-600 text-sm font-medium">
              Watch Site Tour
            </span>
          </div>

        </div>

       {/* Right Text - Redesigned Premium Style */}
<div className="hidden md:flex flex-col items-end text-right relative max-w-md">

  {/* Soft Glow Badge */}
  <div className="mb-4 px-4 py-1 border border-[#08b0ed]/40 bg-[#08b0ed]/50 backdrop-blur-md rounded-full">
    <p className="text-white tracking-[3px] text-xs uppercase">
      Smart Land Investment
    </p>
  </div>

  {/* Decorative Gradient Line */}
  <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-blue-200 mb-5"></div>

  {/* Main Heading */}
  <h2 className="text-4xl lg:text-6xl font-bold text-white leading-tight">
    Own Your <br />
    <span className="relative inline-block text-blue-950">
      Dream Plot

      {/* Highlight Glow */}
      <span className="absolute left-0 bottom-1 w-full h-3 bg-blue-500/20 blur-sm -z-10 rounded"></span>
    </span>
  </h2>

  {/* Sub Text */}
  <p className="text-sm text-gray-600 mt-5 max-w-xs">
    Invest in premium residential and commercial plots with clear legal titles, 
  prime locations, and high growth potential in Berhampur.
  </p>

  {/* Feature Tags */}
  <div className="flex gap-2 mt-6">
    <span className="px-3 py-1 text-xs bg-blue-950/10 border border-white/10 rounded-full text-black/80">
      Verified Plots
    </span>
    <span className="px-3 py-1 text-xs bg-blue-950/10 border border-white/10 rounded-full text-black/80">
      High Growth Areas
    </span>
    <span className="px-3 py-1 text-xs bg-blue-950/10 border border-white/10 rounded-full text-black/80">
      Easy EMI Options
    </span>
  </div>

  {/* Vertical Accent Line */}
  <div className="absolute -right-6 top-10 w-[2px] h-28 bg-gradient-to-b from-blue-400 to-transparent"></div>
</div>
      </div>
    </section>
  );
};

export default ScrollPromo;
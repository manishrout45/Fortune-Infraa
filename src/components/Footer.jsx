import { FaFacebookF, FaLinkedinIn, FaPinterestP } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-gray-300">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div>

          <img
            src="/assets/images/FortuneInfraaLogoW.png"
            alt="Fortune Infraa Logo"
            className="h-14 sm:h-16 w-auto mb-4"
          />

          <p className="text-sm leading-relaxed mb-6">
            Fortune Infraa is dedicated to delivering premium residential and commercial spaces with modern design, quality construction, and long-term value. We focus on creating homes that combine comfort, elegance, and smart living for today’s lifestyle.
          </p>

          {/* ✅ RESPONSIVE SOCIAL ICONS */}
          <div className="flex flex-wrap gap-3 sm:gap-4">

            {[FaFacebookF, FaXTwitter, FaLinkedinIn, FaPinterestP].map((Icon, i) => (
              <div
                key={i}
                className="group w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11
                           flex items-center justify-center
                           bg-[#1c3d57] hover:bg-blue-500
                           rounded-md cursor-pointer
                           transition-all duration-300
                           active:scale-95 hover:-translate-y-1"
              >
                <Icon className="text-white text-sm sm:text-base md:text-lg
                                 group-hover:scale-110 transition-transform duration-300" />
              </div>
            ))}

          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4 relative inline-block">
            Quick Links
            <span className="block w-8 h-[3px] bg-[#08b0ed] mt-2"></span>
          </h3>

          <ul className="space-y-3 text-sm">
            {[
              "About Us",
              "Blog & Articles",
              "Terms and Conditions",
              "Privacy Policy",
              "Contact Us",
            ].map((item, i) => (
              <li key={i} className="hover:text-blue-400 cursor-pointer transition">
                • {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4 relative inline-block">
            Contact
            <span className="block w-8 h-[3px] bg-[#08b0ed] mt-2"></span>
          </h3>

          <div className="space-y-4 text-sm">

            <p className="flex items-start gap-3">
              <FiMapPin className="mt-1 text-[#08b0ed] flex-shrink-0" />
              Infront of Sales Tax Office, Brahmapur, Odisha 760004
            </p>

            <p className="flex items-center gap-3">
              <FiMail className="text-[#08b0ed] flex-shrink-0" />
              officialfortunerealty@gmail.com
            </p>

            <p className="flex items-center gap-3">
              <FiPhone className="text-[#08b0ed] flex-shrink-0" />
              +91 91516 63555
            </p>

          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4 relative inline-block">
            Newsletter
            <span className="block w-8 h-[3px] bg-[#08b0ed] mt-2"></span>
          </h3>

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-md bg-white text-gray-700 outline-none mb-4 text-sm"
          />

          <button className="w-full bg-[#08b0ed] hover:bg-[#08a5de] transition text-white py-3 rounded-md font-medium">
            SUBSCRIBE
          </button>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1c3d57] py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm">

          <div className="flex gap-3 flex-wrap justify-center md:justify-start">
            <span className="hover:text-[#08b0ed] cursor-pointer transition">
              Terms of Use
            </span>
            <span>•</span>
            <span className="hover:text-[#08b0ed] cursor-pointer transition">
              Privacy Policy
            </span>
          </div>

          <p className="text-gray-400 text-center md:text-right">
            2026 © All right reserved by Fortune Infraa
          </p>

        </div>
      </div>

      {/* Scroll To Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6
                   w-11 h-11 sm:w-12 sm:h-12
                   bg-[#08b0ed] hover:bg-[#08a5de]
                   text-white rounded-full shadow-lg
                   flex items-center justify-center
                   transition-all duration-300 hover:-translate-y-1"
      >
        ↑
      </button>

    </footer>
  );
}
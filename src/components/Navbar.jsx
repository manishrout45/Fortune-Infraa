import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes, FaPlus } from "react-icons/fa";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/" },
    { name: "Our Projects", path: "/" },
    { name: "Blog", path: "/" },
    { name: "Contact", path: "/" },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-blue-950 shadow-lg py-3"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">

<div className="flex items-center">
  <img
    src="/assets/images/FortuneInfraaLogoW.png"
    alt="logo"
    className="h-16 w-auto object-contain"
  />
</div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-white font-medium">
            {menuItems.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.path}
                  className="relative py-1 group"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`transition ${
                          isActive ? "text-[#09b1ed]" : "text-white"
                        }`}
                      >
                        {item.name}
                      </span>

                      {/* Underline */}
                      <span
                        className={`absolute left-0 -bottom-1 h-[2px] bg-[#09b1ed] transition-all duration-300
                        ${
                          isActive
                            ? "w-full"
                            : "w-0 group-hover:w-full"
                        }`}
                      ></span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setMobileOpen(true)}
          >
            <FaBars />
          </button>
        </div>
      </nav>

      {/* OVERLAY */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setMobileOpen(false)}
      ></div>

      {/* MOBILE SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-50 transform transition-transform duration-500 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">
<div>
  <img
    src="/assets/images/FortuneInfraaLogo.png"   // change path to your logo file
    alt="Homlisti Logo"
    className="h-14 w-auto "
  />
</div>

          <button
            onClick={() => setMobileOpen(false)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#09b1ed] text-white"
          >
            <FaTimes />
          </button>
        </div>

        {/* Menu Items */}
        <ul className="p-4">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className="flex justify-between items-center border p-4 text-lg font-medium text-blue-900 hover:bg-gray-50 transition"
            >
              <NavLink
                to={item.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  isActive ? "text-[#09b1ed]" : ""
                }
              >
                {item.name}
              </NavLink>

              {/* Plus icon */}
              { (
                <span className="w-8 h-8 flex items-center justify-center border rounded-full text-[#09b1ed]">
                  <FaPlus size={12} />
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
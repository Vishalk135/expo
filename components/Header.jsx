"use client";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // Top row menu
  const topMenu = [
    "Home",
    "African Business Directory",
    "Media Partners",
    "List Your Company",
    "News",
    "About us",
    "Contact us",
    "Subscribe",
  ];

  // Sub menu (below Home)
  const subMenu = ["Exhibitions", "Focus Tanzania"];

  return (
    <header className="bg-[#10679B] text-white">
      <div className="container mx-auto flex flex-col items-center px-6 py-3">
        
        {/* Desktop Menu */}
        <nav className="hidden md:flex flex-col items-center space-y-2 text-sm font-semibold">
          {/* Top Menu */}
          <div className="flex flex-wrap justify-center space-x-6 items-center">
            {topMenu.map((item, index) => (
              <a
                key={index}
                href="#"
                className="hover:text-gray-200 transition-colors"
              >
                {item}
              </a>
            ))}
            {/* Search right after Subscribe */}
            <FiSearch className="w-5 h-5 cursor-pointer hover:text-gray-300" />
          </div>

          
          <div className="pl-5">
            {subMenu.map((item, index) => (
              <a
                key={index}
                href="#"
                className="hover:text-gray-200 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none mt-2"
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#0e5785] px-6 py-4 space-y-3 text-center">
          {[...topMenu, ...subMenu].map((item, index) => (
            <a
              key={index}
              href="#"
              className="block hover:text-gray-200 transition-colors"
            >
              {item}
            </a>
          ))}
          <FiSearch className="w-5 h-5 mt-2 mx-auto cursor-pointer hover:text-gray-300" />
        </div>
      )}
    </header>
  );
}

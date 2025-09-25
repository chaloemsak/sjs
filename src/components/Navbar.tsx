// components/Navbar.tsx
"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false); // FOR MOBILE
  const [openDropdown, setOpenDropdown] = useState<string | null>(null); // FOR Laptop
  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null);  

  const canopyModels = [
    "TOYOTA Hilux",
    "NISSAN Navara",
    "FORD Ranger",
    "FIAT Fullback",
    "MERCEDES X-Class",
    "CHEVROLET Colorado",
    "MITSUBISHI Triton",
    "ISUZU D-Max",
    "MAZDA BT50",
    "VOLKSWAGEN Amarok",
    "MAHINDRA Bolero",
    "TATA Xenon",
    "LDV T60",
    "MG Extender",
    "FOTON Tunland",
    "GWM (GREAT WALL)",
    "SSANGYONG",
    "RAM Canopy",
  ];

  const showDropdown = (id: string) => {
    setOpenDropdown(id);
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);

    // dropdownTimeout.current = setTimeout(() => setOpenDropdown(null), 3000); BUG lol
  };

  useEffect(() => {
    return () => {
      if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    };
  }, []);

  return (
    <nav className="bg-black fixed w-full z-50 p-4 mb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Image src="/sjs-logo.png" alt="SJS Logo" width={300} height={20} />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 font-medium">
            <Link onClick={() => setOpenDropdown(null)} href="/" className="text-white hover:text-red-700">
              Home
            </Link>

            {/* Canopy/Hardtop */}
            <div
              className="relative"
              onMouseEnter={() => showDropdown("canopy")}
              onClick={() =>
                openDropdown == null
                  ? showDropdown("canopy")
                  : setOpenDropdown(null)
              }
              onMouseLeave={() => {
                if (dropdownTimeout.current)
                  clearTimeout(dropdownTimeout.current);
                dropdownTimeout.current = setTimeout(
                  () => setOpenDropdown(null),
                  3000
                );
              }}  
            >
              <button className="text-white hover:text-red-700">
                Canopy/Hardtop
              </button>
              {openDropdown === "canopy" && (
                <div className="absolute left-0 bg-white shadow-lg mt-2 rounded-lg max-h-96 overflow-y-auto w-56">
                  {canopyModels.map((model) => (
                    <Link
                      key={model}
                      href={`/canopy/${model.toLowerCase().replace(/\s+/g, "-")}`}
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      {model}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link onClick={() => setOpenDropdown(null)} href="/pickup-lids" className="text-white hover:text-red-700">
              Pickup Lids
            </Link>
            <Link onClick={() => setOpenDropdown(null)} href="/accessories" className="text-white hover:text-red-700">
              Accessories
            </Link>
            <Link onClick={() => setOpenDropdown(null)} href="/spare-parts" className="text-white hover:text-red-700">
              Spare Parts
            </Link>
            <Link href="/about-us" className="text-white hover:text-red-700">
              About Us
            </Link>
            <Link onClick={() => setOpenDropdown(null)} href="/contact-us" className="text-white hover:text-red-700">
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-red-500 shadow-lg">
          <Link href="/" className="block px-4 py-2 hover:bg-gray-100">
            Home
          </Link>

          {/* Canopy/Hardtop */}
          <div className="border-t">
            <button
              onClick={() => showDropdown("canopy")}
              className="w-full text-left px-4 py-2 hover:bg-gray-100"
            >
              Canopy/Hardtop
            </button>
            {openDropdown === "canopy" && (
              <div className="pl-6 max-h-80 overflow-y-auto">
                {canopyModels.map((model) => (
                  <Link
                    key={model}
                    href={`/canopy/${model.toLowerCase().replace(/\s+/g, "-")}`}
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    {model}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/pickup-lids"
            className="block px-4 py-2 hover:bg-gray-100 border-t"
          >
            Pickup Lids
          </Link>
          <Link
            href="/accessories"
            className="block px-4 py-2 hover:bg-gray-100 border-t"
          >
            Accessories
          </Link>
          <Link
            href="/spare-parts"
            className="block px-4 py-2 hover:bg-gray-100 border-t"
          >
            Spare Parts
          </Link>
          <Link
            href="/about-us"
            className="block px-4 py-2 hover:bg-gray-100 border-t"
          >
            About Us
          </Link>
          <Link
            href="/contact-us"
            className="block px-4 py-2 hover:bg-gray-100 border-t"
          >
            Contact Us
          </Link>
        </div>
      )}
    </nav>
  );
}

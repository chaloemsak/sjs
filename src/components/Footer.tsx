// components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 py-10 md:flex md:justify-between md:items-start">
        {/* About Section */}
        <div className="mb-6 md:mb-0">
          <h3 className="text-lg font-semibold text-white mb-2">SJS Canopy</h3>
          <p className="text-gray-400 max-w-xs">
            Quality canopies, pickup lids, and accessories for all major pickup brands.
            Delivering trusted service and parts for your vehicle.
          </p>
        </div>

        {/* Quick Links */}
        <div className="mb-6 md:mb-0">
          <h4 className="text-md font-semibold text-white mb-2">Quick Links</h4>
          <ul>
            <li>
              <Link href="/" className="hover:text-green-400">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-green-400">
                Services
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-green-400">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/about-us" className="hover:text-green-400">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact-us" className="hover:text-green-400">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div className="mb-6 md:mb-0">
          <h4 className="text-md font-semibold text-white mb-2">Our Products</h4>
          <ul>
            <li>
              <Link href="/canopy/toyota-hilux" className="hover:text-green-400">
                Canopy / Hardtop
              </Link>
            </li>
            <li>
              <Link href="/pickup-lids" className="hover:text-green-400">
                Pickup Lids
              </Link>
            </li>
            <li>
              <Link href="/accessories" className="hover:text-green-400">
                Accessories
              </Link>
            </li>
            <li>
              <Link href="/spare-parts" className="hover:text-green-400">
                Spare Parts
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-md font-semibold text-white mb-2">Contact Us</h4>
          <p className="text-gray-400">
            123 Main Street, Bangkok, Thailand
          </p>
          <p className="text-gray-400 mt-1">Phone: +66 1234 5678</p>
          <p className="text-gray-400 mt-1">Email: info@sjscanopy.com</p>
        </div>
      </div>

      <div className="border-t border-gray-700 text-gray-500 text-sm py-4 text-center">
        &copy; {new Date().getFullYear()} SJS Canopy. All rights reserved.
      </div>
    </footer>
  );
}

import Image from "next/image";
import Link from "next/link";

export default function SparePartsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[60vh]"
        style={{
          backgroundImage: "url('/path/to/hero-image.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white">
          <div>
            <h1 className="text-4xl font-bold">Canopy Spare Parts</h1>
            <p className="mt-4 text-xl">
              Quality replacement parts for your pickup canopy and hardtop.
            </p>
          </div>
        </div>
      </section>

      {/* Spare Parts List */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">Our Spare Parts</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Spare Part 1 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Image
                src="/path/to/spare-part1.jpg"
                alt="Back Door Glass Tinted"
                width={500}
                height={300}
                className="w-full h-48 object-cover rounded-md"
              />
              <h3 className="mt-4 text-xl font-semibold">Back Door Glass Tinted</h3>
              <p className="mt-2 text-gray-700">
                Compatible with various models including Toyota Vigo, Ford Ranger, and more.
              </p>
              <Link href="/spare-parts/back-door-glass" className="mt-4 inline-block text-sky-600">
                Learn More
              </Link>
            </div>
            {/* Spare Part 2 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Image
                src="/path/to/spare-part2.jpg"
                alt="Gas Strut"
                width={500}
                height={300}
                className="w-full h-48 object-cover rounded-md"
              />
              <h3 className="mt-4 text-xl font-semibold">Gas Strut</h3>
              <p className="mt-2 text-gray-700">
                Suitable for various models including Mitsubishi L200, Isuzu D-Max, and more.
              </p>
              <Link href="/spare-parts/gas-strut" className="mt-4 inline-block text-sky-600">
                Learn More
              </Link>
            </div>
            {/* Spare Part 3 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Image
                src="/path/to/spare-part3.jpg"
                alt="Stainless Hinges"
                width={500}
                height={300}
                className="w-full h-48 object-cover rounded-md"
              />
              <h3 className="mt-4 text-xl font-semibold">Stainless Hinges</h3>
              <p className="mt-2 text-gray-700">
                Durable hinges for various canopy models.
              </p>
              <Link href="/spare-parts/stainless-hinges" className="mt-4 inline-block text-sky-600">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Spare Parts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">About Our Spare Parts</h2>
          <p className="mt-4 text-lg text-gray-700">
            Our spare parts are designed to ensure the longevity and functionality of your pickup canopy. Whether you need replacement glass, gas struts, or other components, we have you covered.
          </p>
        </div>
      </section>

      {/* Contact Us */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">Get in Touch</h2>
          <p className="mt-4 text-lg text-gray-700">
            Have questions or need more information? We&apos;re here to help.
          </p>
          <Link
            href="/contact-us"
            className="mt-6 inline-block px-6 py-3 bg-sky-600 text-white rounded-lg"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}

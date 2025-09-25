import Image from "next/image";
import Link from "next/link";

export default function PickupLidsPage() {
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
            <h1 className="text-4xl font-bold">Pickup Lids</h1>
            <p className="mt-4 text-xl">
              Enhance your pickup&apos;s functionality and style with our premium lids.
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">Our Pickup Lids</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Image
                src="/path/to/product1.jpg"
                alt="Fiberglass Pickup LID"
                width={500}
                height={300}
                className="w-full h-48 object-cover rounded-md"
              />
              <h3 className="mt-4 text-xl font-semibold">Fiberglass Pickup LID</h3>
              <p className="mt-2 text-gray-700">
                Lightweight and durable, available in car color or black matte finish.
              </p>
              <Link href="/pickup-lids/fiberglass" className="mt-4 inline-block text-sky-600">
                Learn More
              </Link>
            </div>
            {/* Product 2 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Image
                src="/path/to/product2.jpg"
                alt="Aluminium Pickup LID"
                width={500}
                height={300}
                className="w-full h-48 object-cover rounded-md"
              />
              <h3 className="mt-4 text-xl font-semibold">Aluminium Pickup LID</h3>
              <p className="mt-2 text-gray-700">
                Ribbed design for strength, waterproof with selectable opening angle.
              </p>
              <Link href="/pickup-lids/aluminium" className="mt-4 inline-block text-sky-600">
                Learn More
              </Link>
            </div>
            {/* Product 3 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Image
                src="/path/to/product3.jpg"
                alt="Electric Opening Pickup LID"
                width={500}
                height={300}
                className="w-full h-48 object-cover rounded-md"
              />
              <h3 className="mt-4 text-xl font-semibold">Electric Opening Pickup LID</h3>
              <p className="mt-2 text-gray-700">
                Convenient electric opening system with patent-pending rolling mechanism.
              </p>
              <Link href="/pickup-lids/electric" className="mt-4 inline-block text-sky-600">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Pickup Lids */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">About Our Pickup Lids</h2>
          <p className="mt-4 text-lg text-gray-700">
            Our pickup lids are crafted using the latest technology to ensure durability and functionality. Whether you need a lightweight fiberglass lid or a robust aluminum option, we have a solution to meet your needs.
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

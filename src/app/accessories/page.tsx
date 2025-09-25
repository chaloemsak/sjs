import Image from "next/image";
import Link from "next/link";

export default function PickupAccessoriesPage() {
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
            <h1 className="text-4xl font-bold">Pickup Accessories</h1>
            <p className="mt-4 text-xl">
              Enhance your pickup&apos;s functionality and style with our premium accessories.
            </p>
          </div>
        </div>
      </section>

      {/* Accessories List */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">Our Pickup Accessories</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Accessory 1 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Image
                src="/path/to/accessory1.jpg"
                alt="Push Step Side Step"
                width={500}
                height={300}
                className="w-full h-48 object-cover rounded-md"
              />
              <h3 className="mt-4 text-xl font-semibold">Push Step Side Step</h3>
              <p className="mt-2 text-gray-700">
                Quick and easy to mount & dismount. Open with a simple push of the foot.
              </p>
              <Link href="/pickup-accessories/push-step" className="mt-4 inline-block text-sky-600">
                Learn More
              </Link>
            </div>
            {/* Accessory 2 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Image
                src="/path/to/accessory2.jpg"
                alt="STARLOCK Tailgate Lock"
                width={500}
                height={300}
                className="w-full h-48 object-cover rounded-md"
              />
              <h3 className="mt-4 text-xl font-semibold">STARLOCK Tailgate Lock</h3>
              <p className="mt-2 text-gray-700">
                Enhance pickup security by adding the tailgate lock to the central locking system.
              </p>
              <Link href="/pickup-accessories/starlock" className="mt-4 inline-block text-sky-600">
                Learn More
              </Link>
            </div>
            {/* Accessory 3 */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <Image
                src="/path/to/accessory3.jpg"
                alt="Universal Pickup Tool Box"
                width={500}
                height={300}
                className="w-full h-48 object-cover rounded-md"
              />
              <h3 className="mt-4 text-xl font-semibold">Universal Pickup Tool Box</h3>
              <p className="mt-2 text-gray-700">
                Durable and spacious tool box designed for universal pickup models.
              </p>
              <Link href="/pickup-accessories/tool-box" className="mt-4 inline-block text-sky-600">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Accessories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">About Our Pickup Accessories</h2>
          <p className="mt-4 text-lg text-gray-700">
            Our pickup accessories are crafted using the latest technology to ensure durability and functionality. Whether you need a push step side step, a STARLOCK tailgate lock, or a universal tool box, we have a solution to meet your needs.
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

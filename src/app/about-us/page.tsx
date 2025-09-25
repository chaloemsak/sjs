import Link from "next/link";

export default function AboutSJSProProductsPage() {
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
            <h1 className="text-4xl font-bold">About SJS Pro Products</h1>
            <p className="mt-4 text-xl">
              Leading the way in high-quality canopies, hardtops, and accessories.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">Who We Are</h2>
          <p className="mt-4 text-lg text-gray-700">
            SJS Pro Products Co. Ltd, a division of SJS Group, is a well-established exporter of canopies, hardtops, lids, and accessories for all makes and models of SUVs, commercials, 4×4 vehicles, and pickups.
          </p>
        </div>
      </section>

      {/* History */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">Our History</h2>
          <p className="mt-4 text-lg text-gray-700">
            Founded by Mr. Joseph De Petro, SJS Group is a 100% foreign-owned company with many years of trading experience and a reputation for high-quality products and services.
          </p>
        </div>
      </section>

      {/* Manufacturing Excellence */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">Manufacturing Excellence</h2>
          <p className="mt-4 text-lg text-gray-700">
            Our manufacturing base is located in the heart of Asia-Pacific. SJS rapidly emerged as one of Asia’s leading export companies, currently exporting to over 60 countries.
          </p>
        </div>
      </section>

      {/* Product Quality */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">Product Quality</h2>
          <p className="mt-4 text-lg text-gray-700">
            SJS Pro Products prides itself on producing 100% fiberglass products, ensuring longevity and durability. Our range includes high-quality fiberglass canopies, hardtops, and products to suit various vehicle models.
          </p>
        </div>
      </section>

      {/* Contact Us */}
      <section className="py-16">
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

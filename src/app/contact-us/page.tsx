import Link from "next/link";

export default function ContactUsPage() {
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
            <h1 className="text-4xl font-bold">Contact SJS Pro Products</h1>
            <p className="mt-4 text-xl">
              We&apos;re here to help with your project ideas, product inquiries, or just to say hello.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center">Get in Touch</h2>
          <p className="mt-4 text-lg text-center text-gray-700">
            Whether you&apos;ve got a big idea or need some inspiration, we&apos;re here to create perfect products.
          </p>
          <form className="mt-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-600"
              ></textarea>
            </div>
            <div className="flex justify-center">
              <button
                type="submit"
                className="inline-block px-6 py-3 bg-sky-600 text-white rounded-lg shadow-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">Our Locations</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Headquarters */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold">Headquarters</h3>
              <p className="mt-2 text-gray-700">
                60/2-3 Moo 2, Soi Udomsuk
                <br />
                Sukhumvit Road, Kwang Nong Bon
                <br />
                Khet Pravet, Bangkok 10250
                <br />
                THAILAND
              </p>
            </div>
            {/* Factory */}
            <div className="bg-white p-6 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold">Factory</h3>
              <p className="mt-2 text-gray-700">
                Latkrabang Industrial Estate Export Processing Zone 2
                <br />
                No.10 Chalong Krung 31 Road, Lamplatiew Sub-District
                <br />
                Latkrabang District, Bangkok 10520
                <br />
                THAILAND
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">Contact Details</h2>
          <div className="mt-8">
            <p className="text-lg text-gray-700">
              <strong>Email:</strong>{" "}
              <a href="mailto:sales@sjsproproducts.com" className="text-sky-600">
                sales@sjsproproducts.com
              </a>
            </p>
            <p className="mt-2 text-lg text-gray-700">
              <strong>Phone:</strong> +66 (0) 2399 5400
            </p>
            <p className="mt-2 text-lg text-gray-700">
              <strong>Fax:</strong> +66 (0) 2399 5416
            </p>
            <p className="mt-2 text-lg text-gray-700">
              <strong>Office Hours:</strong> Monday – Saturday (08:00 – 17:00)
            </p>
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold">Follow Us</h2>
          <div className="mt-8 space-x-6">
            <Link href="https://www.facebook.com/sjsproproducts">
              <div className="text-sky-600 hover:text-sky-700">Facebook</div>
            </Link>
            <Link href="https://www.youtube.com/sjsproproducts">
              <div className="text-sky-600 hover:text-sky-700">YouTube</div>
            </Link>
            <Link href="https://www.instagram.com/sjsproproducts">
              <div className="text-sky-600 hover:text-sky-700">Instagram</div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

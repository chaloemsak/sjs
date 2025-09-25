// src/app/page.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useEffect } from "react";

import { FaFacebook, FaYoutube, FaInstagram } from "react-icons/fa";

export default function Home() {
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    // Fake loading timeout
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 m-8">
          {[...Array(2)].map((_, i) => (
            <Card key={i} className="p-4">
              <Skeleton className="h-48 w-full rounded-lg" />
              <div className="mt-4 space-y-2">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 m-8">
          {/* Card 1 */}
          <Card>
            <CardHeader>
              <CardTitle>SJS Canopy / Hardtop</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Image
                src="/car-black.jpg"
                alt="SJS Canopy"
                width={600}
                height={400}
                className="rounded-lg object-cover"
              />
              <p>
                SJS can customise and produce products for special projects to
                suit all customers specification and requirements.
              </p>
              <p>
                SJS Pro-Products prides itself in exceeding our customers’
                satisfaction ensuring they are getting the most innovative
                hardtop canopy available in any market. SJS Pro-Products also
                manufactures products in composite materials, stainless steel,
                aluminium and plastic.
              </p>
            </CardContent>
          </Card>

          {/* Card 2 */}
          <Card>
            <CardHeader>
              <CardTitle>SJS Pro-Products</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Image
                src="/car-black.jpg"
                alt="SJS Pro-Products"
                width={600}
                height={400}
                className="rounded-lg object-cover"
              />
              <p>
                Our hardtop canopies feature solid or sliding glass windows and
                side opening windows to enhance ventilation. All canopies
                include an interior light fitting, a rear spoiler with LED stop
                light, aerodynamic roof rails, rear slam-action door and the
                interior is fully lined in leatherette material.
              </p>
              <p>SJS Pro-Products is a part of SJS Group.</p>
            </CardContent>
          </Card>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 m-8">
        <Image src="/warranty.png"
          alt="Warranty"
          width={600}
          height={400}
          className="rounded-lg object-cover" />
        <Image src="/maintenance.png"
          alt="Warranty"
          width={600}
          height={400}
          className="rounded-lg object-cover" />

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 m-8">
        <iframe
          src="https://maps.google.com/maps?q=SJS%20pro-products%2010%20latkraban&t=m&z=14&output=embed&iwloc=near"
          className="w-full h-full border-0"

          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
         ></iframe>
        <section className="bg-white text-black py-12 px-6 text-center">
          {/* Title */}
          <h2 className="text-base sm:text-2xl font-bold mb-6 uppercase">Factory Information</h2>

          {/* Office Hours */}
          <div className="mb-6">
            <h3 className="font-semibold">Office Hours:</h3>
            <p className="mt-1">Monday – Saturday (08:00 – 17:00)</p>
          </div>

          {/* Address */}
          <div className="mb-6">
            <h3 className="font-semibold">Address</h3>
            <p className="mt-2 max-w-lg mx-auto leading-relaxed">
              Latkrabang Industrial Estate Export Processing Zone 2, No.10
              <br />
              Chalong Krung 31 Road, Lamplatiew Sub- District
              <br />
              Latkrabang District, BANGKOK 10520 THAILAND
            </p>
          </div>

          {/* Contact Button */}
          <div className="mb-6">
            <Link href="/contact-us">
              <button className="bg-orange-500 hover:bg-orange-600 text-black font-semibold py-2 px-6 rounded-md shadow-md">
                CONTACT US
              </button>
            </Link>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold mb-3">Follow Us</h3>
            <div className="flex justify-center space-x-4">
              <a href="https://www.facebook.com/SJScanopy/" target="_blank" aria-label="Facebook" className="text-blue-500 text-2xl">
                <FaFacebook />
              </a>
              <a href="https://www.youtube.com/@sjscanopy" target="_blank" aria-label="YouTube" className="text-red-500 text-2xl">
                <FaYoutube />
              </a>
              <a href="https://www.instagram.com/sjscanopy/" target="_blank" aria-label="Instagram" className="text-pink-500 text-2xl">
                <FaInstagram />
              </a>
            </div>
          </div>
        </section>



      </div>

    </div>
  );
}

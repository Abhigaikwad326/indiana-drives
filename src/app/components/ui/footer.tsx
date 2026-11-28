import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, User } from "lucide-react";
// import { Facebook, Instagram, Linkedin } from "lucide-react";

const quickLinks = [
  // { name: "VFD Repair", href: "/VFD" },
  // { name: "AMC", href: "/amc" },
  { name: "Export", href: "/export" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "FAQs", href: "/faq" },
  { name: "Blog", href: "/blog" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f0f0f] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <Link href="/">
              <Image
                src="/indianadrives_Logo.webp"
                alt="Indiana Drives"
                width={180}
                height={60}
                priority
                className="w-44"
              />
            </Link>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Professional VFD, Servo Drive, PLC & Industrial Automation Repair
              Services with quick turnaround and reliable technical support
              across India.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <Link
                href="#"
                className="rounded-full bg-white p-2 transition  hover:text-white"
              >
                <Image
                  src="/icons/envelope-solid-full.svg"
                  alt="Mail"
                  width={24}
                  height={24}
                />
              </Link>

              <Link
                href="#"
                className="rounded-full bg-white p-2 transition  hover:text-white"
              >
                <Image
                  src="/icons/linkedin-in-brands-solid-full.svg"
                  alt="LinkedIn"
                  width={24}
                  height={24}
                />
              </Link>

              <Link
                href="#"
                className="rounded-full bg-white p-2 transition  hover:text-white"
              >
                <Image
                  src="/icons/facebook-f-brands-solid-full.svg"
                  alt="Instagram"
                  width={24}
                  height={24}
                />
              </Link>
              <Link
                href="#"
                className="rounded-full bg-white p-2 transition  hover:text-white"
              >
                <Image
                  src="/icons/whatsapp-brands-solid-full.svg"
                  alt="WhatApps"
                  width={24}
                  height={24}
                />
              </Link>
              <Link
                href="#"
                className="rounded-full bg-white p-2 transition  hover:text-white"
              >
                <Image
                  src="/icons/youtube-brands-solid-full.svg"
                  alt="WhatApps"
                  width={24}
                  height={24}
                />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="transition duration-300 hover:text-red-500 hover:pl-2"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Contact Us
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone
                  size={18}
                  className="mt-1 font-semibold  flex-shrink-0"
                />
                <span>+91 9870773769</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-1 font-semibold  flex-shrink-0" />
                <span>aniket@indianadrives.com</span>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  size={18}
                  className="mt-1 font-semibold  flex-shrink-0"
                />
                <span>
                  Mon - Sat
                  <br />
                  10:00 AM - 6:00 PM
                </span>
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Our Location
            </h3>

            <div className="flex items-start gap-3 text-sm leading-7">
              <MapPin size={18} className="mt-1 font-semibold flex-shrink-0" />

              <p>
                Plot No. D-222/7,
                <br />
                Near CNG Pump Station,
                <br />
                TTC Industrial Area,
                <br />
                Shiravane, Nerul,
                <br />
                Navi Mumbai,
                <br />
                Maharashtra - 400706
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-white/10" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} Indiana Drives. All Rights Reserved.
          </p>

          <div className="flex gap-6">
            <Link href="./components/privacy" className="hover:text-red-500">
              Privacy Policy
            </Link>

            <Link href="./components/terms" className="hover:text-red-500">
              Terms & Conditions
            </Link>

            {/* <Link href="./components/disclimer" className="hover:text-red-500">
              Disclaimer
            </Link> */}
          </div>
        </div>
      </div>
    </footer>
  );
}

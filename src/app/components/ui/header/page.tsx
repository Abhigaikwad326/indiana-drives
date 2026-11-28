"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "VFD Repair", href: "/VFD" },
  { name: "Motor Repair", href: "/motor" },
  { name: "AMC", href: "/amc" },
  { name: "Control Pannel ", href: "/controlpanel" },
  { name: "About", href: "/about" },
  { name: "Export", href: "/export" },
  { name: "Case Study", href: "/case" },
  // { name: "Blog", href: "/blog" },
  // { name: "FAQs", href: "/faq" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 lg:px-6">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/indianadrives_Logo.webp"
            alt="Indiana Drives"
            width={180}
            height={60}
            priority
            className="w-36 sm:w-40 md:w-44 lg:w-48 h-auto"
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-sm font-medium text-gray-800 transition hover:text-red-600 group"
            >
              {link.name}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Desktop Contact */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50">
            <Phone className="text-red-600" size={18} />
          </div>

          <div>
            <h4 className="text-sm font-semibold">+91 98707 73769</h4>
            <p className="text-xs text-gray-500">24/7 Support</p>
          </div>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden rounded-md p-2 hover:bg-gray-100"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-screen border-t" : "max-h-0"
        }`}
      >
        <nav className="bg-white px-5 py-4">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-gray-100 py-3 text-gray-700 transition hover:pl-2 hover:text-red-600"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Contact */}
        </nav>
      </div>
    </header>
  );
}

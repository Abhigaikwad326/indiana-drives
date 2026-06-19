"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "VFD Repair", href: "/VFD" },
  { name: "AMC", href: "/amc" },
  { name: "Industries", href: "/industeries" },
  { name: "Export", href: "/export" },
  { name: "Case Study", href: "/case" },
  { name: "Blog", href: "/blog" },
  { name: "FAQs", href: "/faq" },
  { name: "Contact", href: "/contact" },
  { name: "About", href: "/about" },
];

export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/indianadrives_Logo.webp"
            alt="Indiana Drives"
            width={180}
            height={60}
            priority
            className="h-auto w-44"
          />
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="relative text-sm font-medium text-gray-800 transition-colors hover:text-red-600 group"
            >
              {link.name}

              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Contact */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50">
            <Phone size={20} className="text-red-600" />
          </div>

          <div>
            <h4 className="font-semibold text-sm">+91 12345 67890</h4>
            <p className="text-xs text-gray-500">24/7 Support</p>
          </div>
        </div>
      </div>
    </header>
  );
}

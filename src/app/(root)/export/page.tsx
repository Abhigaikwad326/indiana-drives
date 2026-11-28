"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Globe2,
  PackageCheck,
  Truck,
  ShieldCheck,
  ArrowUpRight,
  Ship,
  Plane,
  MapPinned,
} from "lucide-react";
import { Main } from "next/document";
import { main } from "framer-motion/m";
const products = [
  {
    title: "Variable Frequency Drives",
    image: "/export/vfd.webp",
    desc: "Energy-efficient VFD solutions for industrial automation and motor control.",
  },
  {
    title: "Servo Drives & Motors",
    image: "/export/servo.webp",
    desc: "High-performance servo systems designed for precision and reliability.",
  },
  {
    title: "PLC & HMI Systems",
    image: "/export/plc.webp",
    desc: "Industrial control and monitoring solutions from leading global brands.",
  },
  {
    title: "Control Panels",
    image: "/export/control-panel.webp",
    desc: "Custom-built LT panels, MCC panels and automation control panels.",
  },
  {
    title: "Industrial Automation",
    image: "/export/automation.webp",
    desc: "Complete automation solutions tailored for manufacturing industries.",
  },
  {
    title: "Electrical Components",
    image: "/export/electrical.webp",
    desc: "Reliable industrial electrical products and automation accessories.",
  },
];
const features = [
  {
    icon: Globe2,
    title: "Global Reach",
    desc: "Serving customers across international markets with reliable export solutions.",
  },
  {
    icon: PackageCheck,
    title: "Premium Packaging",
    desc: "Industrial products are packed securely to ensure safe transportation.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    desc: "Timely dispatch with trusted logistics partners for worldwide shipping.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    desc: "Every product is inspected and tested before shipment.",
  },
];
const exportRegions = [
  {
    region: "Middle East",
    countries: ["UAE", "Saudi Arabia", "Oman", "Qatar", "Kuwait", "Bahrain"],
  },
  {
    region: "Asia",
    countries: [
      "India",
      "Nepal",
      "Bangladesh",
      "Sri Lanka",
      "Singapore",
      "Malaysia",
    ],
  },
  {
    region: "Africa",
    countries: [
      "Kenya",
      "Tanzania",
      "South Africa",
      "Nigeria",
      "Egypt",
      "Ethiopia",
    ],
  },
];
export default function ExportHero() {
  return (
    <main>
      <section className="relative h-[85vh] min-h-[650px] overflow-hidden">
        {/* Background Image */}
        <img
          src="/export/export-hero.webp"
          alt="Indiana Drives Export"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center rounded-full bg-red-600/90 px-5 py-2 text-sm font-semibold text-white backdrop-blur">
              <Globe2 className="mr-2 h-4 w-4" />
              Global Export Solutions
            </span>

            <h1 className="mt-8 text-5xl font-bold leading-tight text-white lg:text-7xl">
              Exporting Industrial
              <br />
              Automation
              <span className="text-red-500"> Worldwide</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-200">
              Indiana Drives exports high-quality Industrial Automation
              Products, VFD Drives, Servo Systems, PLCs, HMIs and Engineering
              Solutions to customers across international markets with reliable
              logistics and technical support.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-xl bg-red-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-red-700"
              >
                Send Export Inquiry
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>

              <Link
                href="/products"
                className="rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur transition hover:bg-white hover:text-black"
              >
                View Products
              </Link>
            </div>

            {/* Stats */}

            <div className="mt-16 flex flex-wrap gap-10 text-white">
              <div>
                <h3 className="text-4xl font-bold text-red-500">25+</h3>
                <p className="mt-1 text-gray-300">Countries Served</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-red-500">20+</h3>
                <p className="mt-1 text-gray-300">Years Experience</p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-red-500">100%</h3>
                <p className="mt-1 text-gray-300">Quality Checked</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left */}

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
                Global Export Solutions
              </span>

              <h2 className="mt-6 text-4xl font-bold leading-tight text-gray-900">
                Delivering Industrial
                <span className="text-red-600"> Automation Solutions</span>{" "}
                Across The World
              </h2>

              <p className="mt-6 text-lg leading-8 text-gray-600">
                Indiana Drives is committed to supplying high-quality industrial
                automation products and engineering solutions to global
                customers. Our experienced team ensures quality inspection,
                secure packaging and timely worldwide delivery for every order.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
                  <p className="text-gray-700">
                    Export Quality Industrial Products
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
                  <p className="text-gray-700">
                    International Packaging Standards
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
                  <p className="text-gray-700">Dedicated Technical Support</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
                  <p className="text-gray-700">Trusted Worldwide Shipping</p>
                </div>
              </div>
            </motion.div>

            {/* Right */}

            <div className="grid gap-6 sm:grid-cols-2">
              {features.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.08,
                    }}
                    whileHover={{
                      y: -6,
                    }}
                    className="group rounded-3xl border border-gray-200 bg-gray-50 p-7 transition-all duration-300 hover:border-red-600 hover:bg-white hover:shadow-xl"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 transition group-hover:bg-red-600">
                      <Icon
                        size={30}
                        className="text-red-600 transition group-hover:text-white"
                      />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-gray-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-gray-600">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Heading */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-3xl text-center"
          >
            <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
              What We Export
            </span>

            <h2 className="mt-5 text-4xl font-bold text-gray-900">
              Industrial Products
              <span className="text-red-600"> We Export</span>
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              We export a wide range of industrial automation products,
              electrical equipment and engineering solutions to customers
              worldwide with reliable logistics support.
            </p>
          </motion.div>

          {/* Product Grid */}

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {products.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="leading-7 text-gray-600">{item.desc}</p>

                  <button className="mt-6 flex items-center gap-2 font-semibold text-red-600 transition-all group-hover:gap-3">
                    Learn More
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          {/* Heading */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
              Global Presence
            </span>

            <h2 className="mt-5 text-4xl font-bold text-gray-900">
              Countries We
              <span className="text-red-600"> Export To</span>
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Indiana Drives proudly exports industrial automation products and
              engineering solutions to customers across multiple countries with
              reliable logistics support.
            </p>
          </motion.div>

          {/* Map */}

          <div className="relative mt-16 overflow-hidden rounded-[32px] border border-gray-200 bg-gray-50 p-12">
            <img
              src="/export/world-map.png"
              alt="World Map"
              className="mx-auto max-h-[420px] w-full object-contain opacity-10"
            />

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {exportRegions.map((item) => (
                <motion.div
                  key={item.region}
                  whileHover={{ y: -6 }}
                  className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-red-600 hover:shadow-xl"
                >
                  <h3 className="text-2xl font-bold text-red-600">
                    {item.region}
                  </h3>

                  <div className="mt-6 space-y-3">
                    {item.countries.map((country) => (
                      <div
                        key={country}
                        className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 transition hover:bg-red-50"
                      >
                        <div className="h-2.5 w-2.5 rounded-full bg-red-600" />

                        <p className="font-medium text-gray-700">{country}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom Stats */}

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl border border-gray-200 bg-gray-50 p-8 text-center">
              <Globe2 className="mx-auto text-red-600" size={42} />

              <h3 className="mt-4 text-4xl font-bold text-gray-900">25+</h3>

              <p className="mt-2 text-gray-600">Countries Served</p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-gray-50 p-8 text-center">
              <Ship className="mx-auto text-red-600" size={42} />

              <h3 className="mt-4 text-4xl font-bold text-gray-900">
                Sea & Air
              </h3>

              <p className="mt-2 text-gray-600">Freight Solutions</p>
            </div>

            <div className="rounded-3xl border border-gray-200 bg-gray-50 p-8 text-center">
              <Plane className="mx-auto text-red-600" size={42} />

              <h3 className="mt-4 text-4xl font-bold text-gray-900">Fast</h3>

              <p className="mt-2 text-gray-600">Worldwide Delivery</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

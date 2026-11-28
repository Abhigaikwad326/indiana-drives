"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

import {
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Eye,
  Target,
  Gem,
  BadgeCheck,
  Wrench,
  Cpu,
  TimerReset,
  Users,
  ShieldCheck,
  Truck,
  MapPinned,
} from "lucide-react";
// import AboutIndiana from "@/components/about/about.tsx";

const features = [
  "20+ Years of Industrial Experience",
  "Trusted Danfoss Channel Partner",
  "Component Level VFD Repairs",
  "Multi-Brand Drive Support",
  "Expert Commissioning & Troubleshooting",
  "Fast & Reliable Customer Support",
];

const items = [
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To become India's most trusted industrial automation and VFD service partner through innovation and quality.",
  },
  {
    icon: Target,
    title: "Our Mission",
    description:
      "Deliver reliable repair, maintenance, automation solutions and exceptional customer service across industries.",
  },
  {
    icon: Gem,
    title: "Our Values",
    description:
      "Integrity, Quality, Innovation and Customer Satisfaction drive everything we do.",
  },
];

const whyFeatures = [
  {
    icon: BadgeCheck,
    title: "20+ Years Experience",
    desc: "Serving industries with trusted VFD repair and automation solutions since 2006.",
  },
  {
    icon: Wrench,
    title: "Component Level Repair",
    desc: "Advanced diagnosis and repair to extend equipment life and reduce replacement cost.",
  },
  {
    icon: Cpu,
    title: "Multi Brand Expertise",
    desc: "Support for ABB, Siemens, Danfoss, Schneider, Delta, INVT and more.",
  },
  {
    icon: TimerReset,
    title: "Fast Turnaround",
    desc: "Quick repair process to minimize machine downtime and production loss.",
  },
  {
    icon: Users,
    title: "Experienced Engineers",
    desc: "Highly skilled technical team for repair, commissioning and troubleshooting.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    desc: "Every repaired drive undergoes complete testing before delivery.",
  },
  {
    icon: Truck,
    title: "On-Site Support",
    desc: "Installation, commissioning and emergency breakdown support at your location.",
  },
  {
    icon: MapPinned,
    title: "PAN India Service",
    desc: "Reliable industrial automation support across India.",
  },
];
export default function AboutHero() {
  return (
    <main>
      {/* About Hero */}
      <section className="relative overflow-hidden bg-white">
        {/* Background Blur */}
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-red-500/10 blur-[130px]" />
        <div className="absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-red-600/10 blur-[150px]" />

        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)] [background-size:70px_70px]" />

        <div className="relative mx-auto flex min-h-[90vh] max-w-7xl items-center px-6 py-20 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* LEFT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
                Since 2006 • Trusted Industrial Automation Partner
              </span>

              <h1 className="mt-8 text-5xl font-extrabold leading-tight text-black md:text-6xl lg:text-7xl">
                About{" "}
                <span className="bg-gradient-to-r from-red-600 via-red-500 to-red-700 bg-clip-text text-transparent">
                  Indiana Drives
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600">
                Delivering reliable{" "}
                <span className="font-semibold text-red-600">
                  VFD Sales, Repairs, AMC Services,
                </span>{" "}
                Industrial Automation Solutions, Commissioning and Technical
                Support with over two decades of engineering excellence.
              </p>

              {/* Features */}
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  "20+ Years Experience",
                  "Component Level Repairs",
                  "Multi Brand Support",
                  "PAN India Service",
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.4 + index * 0.15,
                    }}
                    whileHover={{
                      y: -5,
                    }}
                    className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-red-500 hover:shadow-xl"
                  >
                    <CheckCircle2 className="h-5 w-5 text-red-600" />
                    <span className="font-medium text-gray-700">{item}</span>
                  </motion.div>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-12 flex flex-wrap gap-5">
                <Link
                  href="/contact"
                  className="group inline-flex items-center rounded-full bg-gradient-to-r from-red-600 to-red-700 px-7 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/30"
                >
                  Contact Us
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>

                <Link
                  href="tel:+919999999999"
                  className="group inline-flex items-center rounded-full border border-gray-300 bg-white px-7 py-4 font-semibold text-black transition-all duration-300 hover:border-red-600 hover:bg-red-600 hover:text-white"
                >
                  <PhoneCall className="mr-2 h-5 w-5" />
                  Call Now
                </Link>
              </div>
            </motion.div>

            {/* RIGHT CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 1,
                delay: 0.2,
              }}
              className="relative"
            >
              {/* Decorative Glow */}
              <div className="absolute -inset-4 rounded-[40px] bg-gradient-to-br from-red-500/20 to-transparent blur-3xl" />

              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                transition={{ duration: 0.4 }}
                className="relative overflow-hidden rounded-[32px] border border-red-100 bg-white p-4 shadow-2xl"
              >
                <img
                  src="/about/about-hero.webp"
                  alt="Indiana Drives"
                  className="h-[600px] w-full rounded-[24px] object-cover"
                />
              </motion.div>

              {/* Floating Card */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}
                className="absolute -left-6 bottom-8 rounded-2xl border border-red-100 bg-white p-5 shadow-xl"
              >
                <h3 className="text-3xl font-bold text-red-600">20+</h3>
                <p className="text-sm text-gray-600">
                  Years of Engineering Excellence
                </p>
              </motion.div>

              <motion.div
                animate={{
                  y: [0, 10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                }}
                className="absolute -right-6 top-10 rounded-2xl border border-red-100 bg-white p-5 shadow-xl"
              >
                <h3 className="text-3xl font-bold text-red-600">10K+</h3>
                <p className="text-sm text-gray-600">
                  Industrial Drives Repaired
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About details  */}
      <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        {/* Background Glow */}
        <div className="absolute -left-20 top-10 h-60 w-60 rounded-full bg-red-500/10 blur-[90px] sm:-left-24 sm:top-20 sm:h-72 sm:w-72 sm:blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-red-600/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[150px]" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* LEFT IMAGE */}

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative order-1"
            >
              {/* Glow */}
              <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-red-500/20 to-transparent blur-3xl sm:-inset-4 sm:rounded-[35px]" />

              <motion.div
                whileHover={{
                  scale: 1.02,
                  y: -8,
                }}
                transition={{ duration: 0.35 }}
                className="relative overflow-hidden rounded-3xl border border-red-100 bg-white p-3 shadow-2xl sm:p-4"
              >
                <Image
                  src="/about/about-company.webp"
                  alt="Indiana Drives"
                  width={700}
                  height={800}
                  className="h-[320px] w-full rounded-2xl object-cover sm:h-[450px] lg:h-[650px]"
                />
              </motion.div>

              {/* Floating Card */}

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                }}
                className="absolute right-3 bottom-4 rounded-xl border border-red-100 bg-white p-3 shadow-xl sm:right-6 sm:bottom-8 sm:rounded-2xl sm:p-5 lg:-right-6 lg:p-6"
              >
                <h3 className="text-2xl font-bold text-red-600 sm:text-3xl lg:text-4xl">
                  20+
                </h3>

                <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                  Years of Trusted Service
                </p>
              </motion.div>
            </motion.div>
            {/* RIGHT CONTENT */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="order-2"
            >
              {/* Badge */}

              <span className="inline-flex rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold tracking-wide text-red-600 sm:text-sm">
                ABOUT INDIANA DRIVES
              </span>

              {/* Heading */}

              <h2 className="mt-5 text-3xl font-bold leading-tight text-black sm:text-4xl md:text-5xl lg:mt-6">
                Engineering
                <span className="bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
                  {" "}
                  Excellence{" "}
                </span>
                Since 2006
              </h2>

              {/* Paragraph */}

              <p className="mt-6 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8 lg:mt-8">
                Indiana Drives has been serving industries with reliable
                <span className="font-semibold text-red-600">
                  {" "}
                  Variable Frequency Drive (VFD) Sales, Repair and Industrial
                  Automation Solutions
                </span>
                . Our experienced engineers specialize in component-level
                repairs, commissioning, troubleshooting, preventive maintenance
                and technical support for various industrial applications.
              </p>

              <p className="mt-5 text-base leading-7 text-gray-600 sm:mt-6 sm:text-lg sm:leading-8">
                As a trusted Danfoss Channel Partner, we proudly provide support
                for multiple leading VFD brands including ABB, Siemens,
                Schneider Electric, Delta, INVT, Innovance and many more,
                ensuring reliable performance and long-term customer
                satisfaction.
              </p>

              {/* Features */}

              <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2">
                {features.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.12,
                    }}
                    whileHover={{
                      y: -5,
                    }}
                    className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-500 hover:shadow-xl"
                  >
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-red-600" />

                    <span className="text-sm font-medium text-gray-700 sm:text-base">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* mission vision values */}
      <section className="bg-gradient-to-b from-white to-red-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-14 text-center"
          >
            <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
              Our Foundation
            </span>

            <h2 className="mt-5 text-4xl font-bold text-gray-900">
              Vision, Mission & Values
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 h-full w-[2px] bg-red-200"></div>

            <div className="space-y-8">
              {items.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={index}
                    // initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ x: 8 }}
                    className="relative flex gap-6"
                  >
                    {/* Icon */}
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-lg">
                      <Icon size={22} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-red-500 hover:shadow-xl">
                      <h3 className="mb-2 text-xl font-semibold text-gray-900">
                        {item.title}
                      </h3>

                      <p className="text-gray-600 leading-7">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* why chose us  */}

      <section className="relative overflow-hidden bg-gradient-to-b from-white to-red-50 py-24">
        {/* Background Glow */}
        <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-red-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-500/10 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
              Why Choose Us
            </span>

            <h2 className="mt-5 text-4xl font-bold text-gray-900 md:text-5xl">
              Why Choose
              <span className="text-red-600"> Indiana Drives?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg text-gray-600">
              We combine decades of engineering expertise, cutting-edge repair
              techniques and responsive customer support to deliver reliable
              industrial automation solutions.
            </p>
          </motion.div>

          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -8 }}
            className="mx-auto mt-14 max-w-md rounded-3xl bg-gradient-to-r from-red-600 to-red-700 p-10 text-center text-white shadow-2xl"
          >
            <h3 className="text-6xl font-extrabold">20+</h3>
            <p className="mt-3 text-xl font-semibold">
              Years of Industrial Excellence
            </p>
          </motion.div>

          {/* Features */}
          <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {whyFeatures.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    y: -8,
                  }}
                  className="group rounded-2xl border border-red-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-red-500 hover:shadow-2xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-100 text-red-600 transition-all duration-300 group-hover:bg-red-600 group-hover:text-white">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-5 text-xl font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-20 rounded-3xl border border-red-100 bg-white p-10 text-center shadow-lg"
          >
            <h3 className="text-2xl font-bold text-gray-900">
              Engineering Excellence Since{" "}
              <span className="text-red-600">2006</span>
            </h3>

            <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
              At Indiana Drives, every repair, installation and automation
              project is backed by technical expertise, precision testing and a
              commitment to keeping your production running efficiently with
              minimal downtime.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

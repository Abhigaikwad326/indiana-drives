"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Wrench,
  Cog,
  TimerReset,
  ShieldCheck,
} from "lucide-react";

const features = [
  "AC & DC Motor Repair",
  "Motor Rewinding",
  "Bearing Replacement",
  "Dynamic Balancing",
];
const services = [
  {
    icon: Wrench,
    title: "Motor Rewinding",
    desc: "Precision rewinding using high-quality copper winding materials.",
  },
  {
    icon: Cog,
    title: "Bearing Replacement",
    desc: "Replacement of worn bearings to restore smooth motor operation.",
  },
  {
    icon: TimerReset,
    title: "Dynamic Balancing",
    desc: "Reduce vibration and improve efficiency with rotor balancing.",
  },
  {
    icon: ShieldCheck,
    title: "Complete Overhauling",
    desc: "Complete inspection, repair, testing and quality assurance.",
  },
];
export default function MotorHero() {
  return (
    <main>
      <section className="relative overflow-hidden bg-white">
        {/* Background Decoration */}
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-red-100/40 blur-3xl" />
        <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-gray-200/40 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-8">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
              Industrial Motor Repair Experts
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-gray-900 lg:text-6xl">
              Professional
              <span className="text-red-600"> Motor Repair </span>
              Services
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Restore the performance of your industrial motors with our
              professional repair, rewinding, bearing replacement and
              overhauling services. We provide reliable solutions that minimize
              downtime and maximize productivity.
            </p>

            {/* Features */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-red-600" />

                  <span className="font-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-xl bg-red-600 px-7 py-4 font-semibold text-white transition-all duration-300 hover:bg-red-700 hover:shadow-xl"
              >
                Get Free Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>

              <a
                href="tel:+919876543210"
                className="inline-flex items-center rounded-xl border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-900 transition hover:border-red-600 hover:text-red-600"
              >
                <PhoneCall className="mr-2 h-5 w-5" />
                Call Now
              </a>
            </div>
          </motion.div>

          {/* Right Image */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -left-6 -top-6 h-full w-full rounded-[40px] border-2 border-red-200" />

            <div className="relative overflow-hidden rounded-[32px] bg-gray-100 shadow-2xl">
              <Image
                src="/service/motorhero2.png"
                alt="Industrial Motor Repair"
                width={700}
                height={700}
                className="h-[600px] w-full object-cover transition duration-700 hover:scale-105"
              />

              {/* Overlay Badge */}

              <div className="absolute bottom-6 left-6 rounded-2xl bg-white/90 px-6 py-4 shadow-xl backdrop-blur">
                <h3 className="text-xl font-bold text-gray-900">20+ Years</h3>

                <p className="text-sm text-gray-600">
                  Industrial Repair Experience
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
              Motor Repair Solutions
            </span>

            <h2 className="mt-5 text-4xl font-bold text-gray-900">
              Restore Performance.
              <span className="text-red-600"> Reduce Downtime.</span>
            </h2>

            <p className="mt-5 text-lg text-gray-600 leading-8">
              We repair industrial motors with precision engineering, advanced
              diagnostics and quality-tested components to maximize efficiency
              and extend equipment life.
            </p>
          </motion.div>

          {/* Center Image */}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mt-16 overflow-hidden rounded-[32px]"
          >
            <Image
              src="/service/motorbottom.png"
              alt="Motor Repair"
              width={1400}
              height={700}
              className="h-[450px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/35" />

            <div className="absolute bottom-10 left-10 rounded-2xl bg-white/90 backdrop-blur-md px-8 py-5 shadow-xl">
              <h3 className="text-3xl font-bold text-red-600">20+</h3>

              <p className="text-gray-700">Years of Industrial Experience</p>
            </div>
          </motion.div>

          {/* Service Grid */}

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((item, index) => {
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
                    y: -8,
                  }}
                  className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-red-600 hover:shadow-xl"
                >
                  <div className="flex items-center gap-5">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 transition group-hover:bg-red-600">
                      <Icon
                        className="text-red-600 group-hover:text-white transition"
                        size={30}
                      />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-gray-600 text-sm leading-6">
                        High-quality repair with genuine engineering standards
                        and performance testing.
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

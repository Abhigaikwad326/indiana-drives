"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  {
    title: "VFD Repair for Textile Industry",
    image: "/case-study/vfd.webp",
    category: "VFD Repair",
    desc: "Successfully repaired a damaged VFD drive and restored production within 48 hours.",
  },
  {
    title: "Servo Drive Restoration",
    image: "/case-study/servo.webp",
    category: "Servo Repair",
    desc: "Component-level repair that reduced replacement costs by nearly 80%.",
  },
  {
    title: "PLC Control System",
    image: "/case-study/plc.webp",
    category: "PLC Repair",
    desc: "Complete PLC diagnosis and repair for a manufacturing automation line.",
  },
  {
    title: "Motor Overhauling",
    image: "/case-study/motor.webp",
    category: "Motor Repair",
    desc: "Industrial AC motor overhauled with rewinding and bearing replacement.",
  },
  {
    title: "HMI Panel Repair",
    image: "/case-study/hmi.webp",
    category: "HMI Repair",
    desc: "Touch panel restored with display replacement and complete testing.",
  },
  {
    title: "Industrial Automation",
    image: "/case-study/automation.webp",
    category: "Automation",
    desc: "Automation system upgraded to improve productivity and reduce downtime.",
  },
];

export default function CaseStudyGrid() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
            Case Studies
          </span>

          <h2 className="mt-5 text-3xl font-bold text-gray-900 sm:text-4xl">
            Real Projects.
            <span className="text-red-600"> Real Results.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
            Explore how Indiana Drives has successfully solved industrial
            automation challenges across various industries.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {caseStudies.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                y: -8,
              }}
              className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:border-red-600 hover:shadow-xl"
            >
              {/* Image */}

              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute left-5 top-5 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white">
                  {item.category}
                </div>
              </div>

              {/* Content */}

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-600">{item.desc}</p>

                {/* Results */}

                <div className="mt-6 flex gap-3">
                  <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    ✓ Cost Saving
                  </span>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    ✓ Fast Repair
                  </span>
                </div>

                <button className="mt-8 flex items-center gap-2 font-semibold text-red-600 transition-all group-hover:gap-3">
                  Read Case Study
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, BadgeCheck, Clock3, ShieldCheck } from "lucide-react";

const services = [
  {
    title: "Servo Drive Repair",
    image: "/service/servorepair.png",
    price: "₹2,500",
    range: "Up to ₹25,000",
    desc: "Professional diagnosis and repair of industrial servo drives with advanced testing.",
  },
  {
    title: "Servo Motor Repair",
    image: "/service/servomotor.png",
    price: "₹3,000",
    range: "Up to ₹40,000",
    desc: "Complete rewinding, bearing replacement and encoder testing for servo motors.",
  },
  {
    title: "PLC Repair",
    image: "/service/plcrepair.png",
    price: "₹2,000",
    range: "Up to ₹35,000",
    desc: "Reliable PLC troubleshooting and component-level repair for all major brands.",
  },
  {
    title: "HMI Repair",
    image: "/service/hmirepair.avif",
    price: "₹1,500",
    range: "Up to ₹20,000",
    desc: "Industrial HMI display, touch panel and motherboard repair services.",
  },
  {
    title: "Soft Starter Repair",
    image: "/service/Soft-Start-Repair-Service-Repair-Service..jpg",
    price: "₹2,000",
    range: "Up to ₹18,000",
    desc: "Repair and testing of industrial soft starters for reliable performance.",
  },
  {
    title: "PCB Repair",
    image: "/service/pcbrepairs.jpeg",
    price: "₹800",
    range: "Up to ₹15,000",
    desc: "Precision PCB diagnosis, soldering and component replacement.",
  },
];

export default function RepairServices() {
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
            Industrial Services
          </span>

          <h2 className="mt-5 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            Reliable Repair
            <span className="text-red-600"> Solutions</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
            Expert repair solutions for industrial automation systems,
            minimizing downtime and maximizing operational efficiency.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                y: -10,
              }}
              className="group overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-sm transition-all duration-500 hover:border-red-600 hover:shadow-2xl"
            >
              {/* Image */}

              <div className="relative h-60 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                {/* Price */}

                <div className="absolute left-5 top-5 rounded-full bg-red-600 px-4 py-2 text-white shadow-lg">
                  <p className="text-xs">Starting From</p>

                  <h4 className="font-bold">{item.price}</h4>
                </div>

                {/* Title */}

                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Content */}

              <div className="p-6">
                <p className="leading-7 text-gray-600">{item.desc}</p>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <BadgeCheck size={18} className="text-red-600" />

                    <span className="text-sm text-gray-700">
                      Genuine Components
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <ShieldCheck size={18} className="text-red-600" />

                    <span className="text-sm text-gray-700">
                      Multi Brand Support
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock3 size={18} className="text-red-600" />

                    <span className="text-sm text-gray-700">
                      Quick Turnaround Time
                    </span>
                  </div>
                </div>
                {/* Bottom */}

                <div className="mt-8 border-t border-gray-200 pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-gray-500">
                        Price Range
                      </p>

                      <h4 className="mt-1 text-lg font-bold text-gray-900">
                        {item.range}
                      </h4>
                    </div>

                    <button className="group/btn inline-flex items-center rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-red-700">
                      Get Quote
                      <ArrowRight
                        size={18}
                        className="ml-2 transition-transform duration-300 group-hover/btn:translate-x-1"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl border border-red-200 bg-red-50 p-6 text-center sm:p-8"
        >
          <h3 className="text-xl font-bold text-gray-900">
            Pricing Information
          </h3>

          <p className="mx-auto mt-4 max-w-3xl leading-8 text-gray-600">
            The above pricing is indicative only. Final repair cost depends on
            the equipment brand, fault type, component availability, power
            rating and repair complexity. Contact our experts for a detailed
            inspection and quotation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

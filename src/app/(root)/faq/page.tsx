"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What types of VFDs does Indiana Drives repair?",
    answer:
      "We repair VFDs across all major brands including ABB, Siemens, Schneider Electric, Danfoss,Mitsubishi, Allen-Bradley, and Delta — covering single-phase and three-phase drives from fractional kWup to 630 kW and above. If you are unsure whether we support your make and model, contact us withthe nameplate details and we will advise.",
  },
  {
    question: "What is your typical VFD repair turnaround time?",
    answer:
      "Standard turnaround is 3 to 7 working days after fault diagnosis is complete. For critical production environments we offer priority repair with a 24 to 48-hour turnaround. Turnaround time depends on parts availability; we maintain a running stock of common IGBT modules, gate drivers, DC bus capacitors, and control boards to enable faster resolution.",
  },
  {
    question: "How do you diagnose a faulty VFD?",
    answer:
      "Our engineers follow a structured diagnostic process: visual inspection for burn marks, swollen capacitors, and damaged components → power section testing of the DC bus voltage and IGBT switching behaviour → control board analysis → load testing under simulated conditions. A written fault report is shared with every repair, documenting the root cause and the corrective action taken.",
  },
  {
    question: "Do you provide a warranty on repaired VFDs?",
    answer:
      "Yes. All repaired VFDs carry a 6-month warranty against the same fault. The warranty covers parts and labour. It does not cover damage caused by improper installation, voltage surges, or operating conditions outside the drive&#39;s rated specifications. Warranty terms are documented and provided with every repaired unit.",
  },
  {
    question: "Can you repair VFDs on-site at our plant?",
    answer:
      "Yes. For VFDs that cannot be safely removed from the installation, or where production downtime is a concern, our engineers can travel to your facility. On-site visits are scheduled by prior appointment. Travel charges apply based on location. AMC contract customers receive priority on-site response at no additional call-out fee.",
  },
  {
    question: "How can I request a repair quotation?",
    answer:
      "Simply fill out our Contact Form, call our team or email your requirements. We'll inspect the equipment and provide a detailed quotation.",
  },
  {
    question: "What types of motors do you repair and rewind?",
    answer:
      "We service AC induction motors (single and three-phase), DC motors, servo motors, and specialn application motors including explosion-proof and TEFC variants. Our facility handles motors from 0.25 kW to several hundred kW. We also repair gear motors and pump motors used in industrial process lines.",
  },
  {
    question:
      "How do you ensure rewinding quality matches original specifications?",
    answer:
      "SWe use precision winding machines and calibrated wire gauges to match original winding data — turn per coil, conductor cross-section, insulation class, and connection type. Post-winding, every motor goes through surge testing, insulation resistance (IR) testing at 500V/1000V, and a no-load run test. Data is logged and shared with the client upon delivery.",
  },
  {
    question: "When should I rewind rather than replace a motor?",
    answer:
      "Rewinding is cost-effective when the motor frame, shaft, and bearings are in sound condition and the winding failure is the primary fault. As a general rule, rewinding is recommended when the repair cost stays below 60 to 65 per cent of a new equivalent motor&#39;s price. Our engineers will assess your motor and provide an honest cost-benefit recommendation before any work begins.",
  },
  {
    question:
      "Do you also replace bearings and mechanical components during repair?",
    answer:
      "Yes. A full motor overhaul includes bearing replacement (SKF, FAG, or equivalent), shaft inspection,housing cleaning, and end-shield alignment. We recommend a complete overhaul along side any rewinding job to maximise restored service life and prevent early repeat failures.",
  },
  {
    question:
      "Can you repair motors from OEM equipment we no longer get spares for?",
    answer:
      "Yes. Older or discontinued motors where OEM support has lapsed are a common use case for us. Our team can reverse-engineer winding data from the existing coil if nameplate or winding records are unavailable, and machine or source non-standard mechanical parts where feasible.",
  },
  {
    question: "What is a Comprehensive AMC and what does it cover?",
    answer:
      "A Comprehensive AMC is Indiana Drives&#39; all-inclusive maintenance contract designed for facilities where unplanned downtime carries significant production cost. Under this plan: • All parts and labour costs for covered faults are included in the contract value — no separate invoicing for breakdown repairs • Scheduled preventive maintenance visits (quarterly or bi-annual) with full equipment inspection • Priority breakdown response with SLA-backed response times • VFD parameter backup, documentation, and version control maintained by Indiana Drives",
  },
];

export default function FAQSection() {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-14 text-center">
          <span className="rounded-full bg-red-50 px-4 py-2 text-lg font-semibold text-red-600">
            FAQs
          </span>

          <h2 className="mt-5 text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Find answers to the most common questions about our industrial
            repair and automation services.
          </p>
        </div>

        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              layout
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <button
                onClick={() => setActive(active === index ? null : index)}
                className="flex w-full items-center justify-between p-6 text-left transition hover:bg-red-50"
              >
                <h3 className="text-lg font-semibold text-gray-900">
                  {faq.question}
                </h3>

                <ChevronDown
                  className={`h-5 w-5 text-red-600 transition-transform duration-300 ${
                    active === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {active === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-gray-100 px-6 py-5">
                      <p className="leading-8 text-gray-600">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

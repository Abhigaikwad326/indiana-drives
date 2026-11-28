"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ArrowUpRight } from "lucide-react";

const features = [
  "Premium Electrical Components",
  "IEC & Industrial Standards",
  "Custom Built Solutions",
  "Factory Tested Panels",
  "Energy Efficient Design",
  "Reliable Long-Term Performance",
];
const panels = [
  {
    title: "MCC Panel",
    image: "/images/panels/mcc.png",
    description:
      "Motor Control Center panels designed for safe and efficient motor operation.",
  },
  {
    title: "PCC Panel",
    image: "/images/panels/pcc.png",
    description:
      "Power Control Center panels for reliable electrical power distribution.",
  },
  {
    title: "PLC Panel",
    image: "/images/panels/plc.png",
    description:
      "Automation panels with PLC systems for industrial process control.",
  },
  {
    title: "VFD Panel",
    image: "/images/panels/vfd.png",
    description:
      "Variable Frequency Drive panels for precise motor speed control.",
  },
  {
    title: "APFC Panel",
    image: "/images/panels/apfc.png",
    description:
      "Automatic Power Factor Correction panels to improve energy efficiency.",
  },
  {
    title: "AMF Panel",
    image: "/images/panels/amf.png",
    description:
      "Automatic Main Failure panels for seamless generator changeover.",
  },
];

export default function Hero() {
  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-gray-50 to-red-50 min-h-screen flex items-center">
        {/* Background Glow */}
        <div className="absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-red-500/5 blur-[100px]" />

        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10 py-20">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* LEFT CONTENT */}
            <div>
              <span className="inline-flex items-center rounded-full border border-red-200 bg-red-100 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-red-700">
                Indiana Drives
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl lg:text-7xl">
                Industrial
                <span className="block text-red-600">Control Panels</span>
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-8 text-gray-600">
                We manufacture high-performance MCC, PCC, PLC, VFD, APFC and
                customized electrical control panels engineered for industrial
                automation, safety, and reliable performance.
              </p>

              {/* Features */}
              <div className="mt-8 grid grid-cols-2 gap-4 text-sm font-medium text-gray-700">
                <div>✔ MCC Panels</div>
                <div>✔ PLC Panels</div>
                <div>✔ PCC Panels</div>
                <div>✔ Custom Design</div>
              </div>

              {/* Buttons */}
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-lg bg-red-600 px-7 py-4 font-semibold text-white transition hover:bg-red-700"
                >
                  Request Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>

                <Link
                  href="/products"
                  className="rounded-lg border border-gray-300 bg-white px-7 py-4 font-semibold text-gray-800 transition hover:border-red-600 hover:text-red-600"
                >
                  Explore Products
                </Link>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative flex justify-center lg:justify-end">
              {/* Decorative Card */}
              <div className="absolute left-0 top-10 hidden rounded-xl bg-white p-4 shadow-xl lg:block">
                <p className="text-xs font-semibold uppercase tracking-wide text-red-600">
                  Certified
                </p>
                <h4 className="mt-1 text-lg font-bold text-gray-900">
                  ISO Quality
                </h4>
              </div>

              {/* Main Image */}
              <div className="relative h-[420px] w-full max-w-[650px] md:h-[550px] lg:h-[700px]">
                <Image
                  src="/images/control-panel.png"
                  alt="Industrial Control Panel"
                  fill
                  priority
                  className="object-contain drop-shadow-2xl"
                />
              </div>

              {/* Floating Card */}
              <div className="absolute bottom-10 right-0 hidden rounded-xl bg-white p-4 shadow-xl lg:block">
                <p className="text-xs font-semibold uppercase tracking-wide text-red-600">
                  Safety
                </p>
                <h4 className="mt-1 text-lg font-bold text-gray-900">
                  IEC Standard
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Heading */}
          <div className="max-w-3xl">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-red-600">
              About Indiana Drives
            </span>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
              Reliable Industrial Control Panels
              <span className="block text-red-600">
                Designed for Every Industry
              </span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Indiana Drives manufactures high-quality industrial electrical
              control panels engineered for automation, power distribution,
              motor control, and customized industrial applications. Every panel
              is designed using premium components and thoroughly tested before
              delivery to ensure maximum safety, durability, and performance.
            </p>
          </div>

          {/* Content */}
          <div className="mt-20 grid items-center gap-16 lg:grid-cols-2">
            {/* Image */}
            <div className="relative">
              <div className="absolute -left-5 -top-5 h-full w-full rounded-3xl border-2 border-red-100"></div>

              <div className="relative overflow-hidden rounded-3xl bg-gray-100 shadow-2xl">
                <Image
                  src="/images/about-control-panel.jpg"
                  alt="Control Panel Manufacturing"
                  width={700}
                  height={700}
                  className="h-full w-full object-cover transition duration-700 hover:scale-105"
                />
              </div>

              {/* Floating Card */}
              <div className="absolute bottom-6 left-6 rounded-2xl bg-white px-6 py-5 shadow-xl">
                <h3 className="text-3xl font-bold text-red-600">500+</h3>
                <p className="text-sm text-gray-600">
                  Successful Installations
                </p>
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-3xl font-bold text-gray-900">
                Built for Industrial Excellence
              </h3>

              <p className="mt-5 text-lg leading-8 text-gray-600">
                Our control panels are manufactured with precision engineering,
                high-grade materials, and advanced automation technologies,
                ensuring seamless operation across diverse industrial sectors.
              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {features.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-red-500 hover:shadow-lg"
                  >
                    <CheckCircle2 className="mt-1 h-6 w-6 text-red-600" />

                    <span className="font-medium text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-gray-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-600">
              Our Products
            </p>

            <h2 className="mt-4 text-4xl font-bold text-gray-900 md:text-5xl">
              Industrial Control Panel Solutions
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
              Indiana Drives offers a complete range of industrial control
              panels engineered for automation, power distribution, safety and
              efficient plant operations.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {panels.map((panel) => (
              <div
                key={panel.title}
                className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-[320px] bg-gradient-to-br from-gray-100 to-white">
                  <Image
                    src={panel.image}
                    alt={panel.title}
                    fill
                    className="object-contain p-8 transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900">
                    {panel.title}
                  </h3>

                  <p className="mt-4 leading-7 text-gray-600">
                    {panel.description}
                  </p>

                  <Link
                    href="#"
                    className="mt-8 inline-flex items-center gap-2 font-semibold text-red-600"
                  >
                    Learn More
                    <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

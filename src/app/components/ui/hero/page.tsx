import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  CheckCircle2,
  PhoneCall,
  Settings,
  User,
  Wrench,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const stats = [
  {
    icon: User,
    value: "12+",
    title: "Years Experience",
  },
  {
    icon: Wrench,
    value: "5000+",
    title: "Repairs Completed",
  },
  {
    icon: ShieldCheck,
    value: "1000+",
    title: "AMC Contracts",
  },
  {
    icon: Headphones,
    value: "24/7",
    title: "Support Available",
  },
];
const services = [
  {
    id: "01",
    title: "VFD Services",
    image: "/vfd_repair.png",
    href: "/VFD",
    description: "Precision repair solutions to restore peak performance.",
    items: [
      "VFD Repair Services",
      "Power Supply Repair",
      "Servo Drive Repair",
      "Motherboard Repair",
      "PLC & HMI Repair",
      "Encoder & Feedback Repair",
    ],
  },
  {
    id: "02",
    title: " Annual Maintenance Contract.",
    image: "/service/handshake.png",
    href: "/amc",
    description: "Preventive maintenance for reliable industrial operations.",
    items: [
      "AMC Support",
      "On-site Service",
      "Panel Inspection",
      "Electrical Testing",
      "Machine Health Check",
      "Emergency Support",
    ],
  },
  {
    id: "03",
    href: "/motor",
    title: "Motors Repair",
    image: "/service/motorsrepair.png",
    description:
      "Advanced automation solutions for enhanced productivity and operational efficiency",
    items: [
      "PLC Programming",
      "HMI Development",
      "SCADA",
      "Panel Design",
      "Commissioning",
      "Retrofit Solutions",
    ],
  },
];
const brands = [
  "/brandimages/adani.webp",
  "/brandimages/airport.webp",
  "/brandimages/indiabulls.webp",
  "/brandimages/jsw.webp",
  "/brandimages/ongc.webp",
  "/brandimages/pep.webp",
  "/brandimages/posco.webp",
  "/brandimages/rcf.webp",
  "/brandimages/ub.webp",
];
const partners = [
  "/partner/ABB_Group-Logo.wine.svg",
  "/partner/danfoss.jpeg",
  "/partner/delta.png",
  "/partner/simens.png",
  "/partner/weg.png",
  "/partner/ABB_Group-Logo.wine.svg",
  "/partner/danfoss.jpeg",
  "/partner/delta.png",
  "/partner/simens.png",
  "/partner/weg.png",
];

export default function Home() {
  return (
    <main>
      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* LEFT */}

            <div>
              <span className="inline-flex items-center rounded-full bg-red-50 text-red-600 px-4 py-2 text-sm font-semibold">
                India's Trusted Industrial Automation Partner
              </span>

              <h1 className="mt-8 text-5xl lg:text-7xl font-black leading-tight text-gray-900">
                Expert
                <span className="text-red-600"> VFD </span>&
                <span className="text-red-600"> Servo </span>
                Drive Repair
              </h1>

              <p className="mt-8 text-lg text-gray-600 leading-8">
                We specialize in repairing VFDs, Servo Drives, PLCs, HMIs and
                Industrial Electronics with component-level diagnostics, fast
                turnaround and nationwide support.
              </p>

              {/* Features */}

              <div className="mt-10 grid sm:grid-cols-2 gap-5">
                {[
                  "Free Diagnosis",
                  "ISO Certified Lab",
                  "90 Days Warranty",
                  "24/7 Emergency Support",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="text-red-600" size={20} />

                    <span className="font-medium text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              {/* Buttons */}

              <div className="mt-12 flex flex-wrap gap-5">
                <button className="bg-red-600 hover:bg-red-700 transition px-8 py-4 rounded-lg text-white font-semibold flex items-center gap-2">
                  Request Repair
                  <ArrowRight size={18} />
                </button>

                <button className="border-2 border-gray-300 hover:border-red-600 transition px-8 py-4 rounded-lg font-semibold flex items-center gap-3">
                  <PhoneCall size={18} />
                  Call Expert
                </button>
              </div>
            </div>

            {/* RIGHT */}

            <div className="relative">
              <div className="absolute inset-0 bg-red-100 blur-[120px] rounded-full"></div>

              <Image
                src="/HEROPAGE.png"
                alt="Industrial Automation"
                width={950}
                height={950}
                className="relative z-10  object-contain"
              />

              {/* Floating Card */}

              <div className="absolute left-0 bottom-8 bg-white rounded-2xl shadow-2xl p-6 z-20">
                <h3 className="text-4xl font-bold text-red-600">15+</h3>

                <p className="text-gray-600 mt-2">Years Experience</p>
              </div>

              {/* Floating Card */}

              <div className="absolute right-0 top-10 bg-white rounded-2xl shadow-2xl p-6 z-20">
                <h3 className="text-4xl font-bold text-red-600">5000+</h3>

                <p className="text-gray-600 mt-2">Drives Repaired</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-red-700 via-red-600 to-red-700 rounded-2xl shadow-xl">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className={`flex items-center gap-5 px-8 py-6
                  ${
                    index !== stats.length - 1
                      ? "lg:border-r lg:border-red-400"
                      : ""
                  }
                  ${index < 2 ? "border-b lg:border-b-0 border-red-400" : ""}`}
                  >
                    <div className="flex items-center justify-center">
                      <Icon
                        size={44}
                        strokeWidth={1.8}
                        className="text-white"
                      />
                    </div>

                    <div>
                      <h2 className="text-white text-4xl font-bold leading-none">
                        {stat.value}
                      </h2>

                      <p className="text-white/95 text-sm font-medium mt-2">
                        {stat.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="">
          <div className="text-center mb-6">
            <p className="text-2xl font-bold text-red-600">Our Services</p>

            <p className="text-black text-5xl font-light mt-2">
              End-to-End Solution for Every Industrial Need
            </p>

            <p className="text-black text-lg font-light mt-4">
              From diagnostics to deployment, we provide complete support
              <br />
              to keep your operations running smoothly and efficiently.
            </p>
          </div>
          {/* Service Cards */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-5">
              <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
                {services.map((service) => (
                  <Link href={service.href} key={service.id}>
                    <div
                      key={service.id}
                      className="bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 p-6"
                    >
                      {/* Header */}
                      <div className="flex justify-between items-center mb-5">
                        <div className="flex items-center gap-3">
                          <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center">
                            <Settings className="text-white" size={28} />
                          </div>

                          <h3 className="text-xl font-bold text-gray-900">
                            {service.title}
                          </h3>
                        </div>

                        <span className="text-4xl font-bold text-red-600">
                          {service.id}
                        </span>
                      </div>

                      {/* Image */}
                      <div className="overflow-hidden rounded-xl">
                        <Image
                          src={service.image}
                          alt={service.title}
                          width={600}
                          height={350}
                          className="w-full h-52 object-cover hover:scale-105 transition duration-500"
                        />
                      </div>

                      {/* Description */}
                      <p className="text-gray-600 mt-5 leading-7">
                        {service.description}
                      </p>

                      {/* List */}
                      <div className="grid grid-cols-2 gap-x-6 gap-y-3 mt-6">
                        {service.items.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 text-sm text-gray-700"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-red-600 flex-shrink-0"
                            />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
      <section className="bg-white py-10">
        <div className="max-w-7xl mx-auto px-6 h-full">
          <p className="text-md font-semibold uppercase text-red-500  mb-5">
            Trusted By Industry Leaders
          </p>

          <div className="relative ">
            {/* Left Fade */}
            {/* <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-10" /> */}

            {/* Right Fade */}
            {/* <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-10" /> */}

            <div className="flex w-max animate-marquee gap-14 h-25 items-center">
              {[...brands, ...brands].map((logo, index) => (
                <div
                  key={index}
                  className="flex h-14 w-32 items-center justify-center flex-shrink-0"
                >
                  <Image
                    src={logo}
                    alt="Brand"
                    width={120}
                    height={50}
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className=" overflow-hidden mb-4">
        <div className="max-w-7xl mx-auto px-6  mb-10">
          <p className="text-red-500 font-semibold uppercase tracking-[3px] text-sm">
            Partner With Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">
            Join Our Growing Network of Partners
          </h2>
        </div>

        <div className="relative">
          {/* Left Fade */}
          {/* <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-10" /> */}

          {/* Right Fade */}
          {/* <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white to-transparent z-10" /> */}

          <div className="flex w-max animate-marquee-reverse gap-16 items-center">
            {[...partners, ...partners].map((logo, index) => (
              <div
                key={index}
                className="flex h-20 w-48 items-center justify-center rounded-xl x-6 shadow-lg flex-shrink-0"
              >
                <Image
                  src={logo} // Replace with your logo
                  alt="Partner Logo"
                  width={140}
                  height={60}
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

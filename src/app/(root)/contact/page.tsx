"use client";
import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  PhoneCall,
  Mail,
  MapPin,
  Clock3,
  CheckCircle2,
  Phone,
  ArrowUpRight,
} from "lucide-react";

const contactInfo = [
  {
    icon: PhoneCall,
    title: "Call Us",
    value: "+91 98765 43210",
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@indianadrives.com",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Panvel, Maharashtra",
  },
  {
    icon: Clock3,
    title: "Working Hours",
    value: "Mon - Sat | 9:30 AM - 6:30 PM",
  },
];
const locations = [
  "Mumbai",
  "Navi Mumbai",
  "Thane",
  "Pune",
  "Panvel",
  "Nashik",
  "Nagpur",
  "Goa",
];

export default function ContactHero() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    setIsSubmitting(true);
    setFormMessage("");

    const formData = new FormData(form);

    const enquiryData = {
      fullName: formData.get("fullName"),
      company: formData.get("company"),
      email: formData.get("email"),
      mobile: formData.get("mobile"),
      service: formData.get("service"),
      message: formData.get("message"),
      privacyConsent: formData.get("privacyConsent") === "on",
    };

    try {
      const response = await fetch("http://localhost:5000/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(enquiryData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Submission failed");
      }

      setFormMessage("Your enquiry has been submitted successfully!");
      form.reset();
    } catch (error) {
      setFormMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <main>
      <section className="relative overflow-hidden bg-white">
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)] [background-size:60px_60px]" />

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-4xl text-center"
          >
            <span className="inline-flex rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
              Contact Indiana Drives
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-gray-900 lg:text-6xl">
              Let's Build Reliable
              <span className="text-red-600"> Industrial Solutions</span>
              Together
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
              Whether you need VFD Repair, Industrial Automation, AMC Services,
              Commissioning or Technical Support, our experienced engineers are
              ready to assist your business.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-red-600 px-7 py-4 font-semibold text-white transition-all duration-300 hover:bg-red-700 hover:shadow-lg"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>

              <Link
                href="tel:+919876543210"
                className="inline-flex items-center rounded-full border border-gray-300 px-7 py-4 font-semibold text-gray-900 transition-all duration-300 hover:border-red-600 hover:bg-red-50"
              >
                <PhoneCall className="mr-2 h-5 w-5 text-red-600" />
                Call Now
              </Link>
            </div>
          </motion.div>

          {/* Contact Cards */}
          <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  whileHover={{ y: -6 }}
                  className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-red-500 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-50">
                    <Icon className="h-7 w-7 text-red-600" />
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    {item.value}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* LEFT SIDE */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
                Contact Information
              </span>

              <h2 className="mt-5 text-4xl font-bold text-gray-900">
                Let's Start a Conversation
              </h2>

              <p className="mt-5 text-gray-600 leading-8">
                Whether you need VFD Repair, AMC, Industrial Automation,
                Commissioning or Technical Support, our team is here to help.
              </p>

              <div className="mt-10 space-y-5">
                <div className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                  <div className="rounded-xl bg-red-50 p-3">
                    <Phone className="text-red-600" size={22} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">Call Us</h4>
                    <p className="mt-1 text-gray-600">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                  <div className="rounded-xl bg-red-50 p-3">
                    <Mail className="text-red-600" size={22} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">Email Us</h4>
                    <p className="mt-1 text-gray-600">info@indianadrives.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                  <div className="rounded-xl bg-red-50 p-3">
                    <MapPin className="text-red-600" size={22} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">Office</h4>
                    <p className="mt-1 text-gray-600">
                      Panvel, Navi Mumbai, Maharashtra
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                  <div className="rounded-xl bg-red-50 p-3">
                    <Clock3 className="text-red-600" size={22} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Working Hours
                    </h4>
                    <p className="mt-1 text-gray-600">Monday - Saturday</p>
                    <p className="text-gray-600">9:30 AM - 6:30 PM</p>
                  </div>
                </div>
              </div>

              {/* Why Choose */}
              <div className="mt-10 rounded-3xl bg-white border border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900">
                  Why Choose Indiana Drives?
                </h3>

                <div className="mt-5 space-y-4">
                  {[
                    "20+ Years of Experience",
                    "Multi Brand VFD Repair",
                    "Experienced Engineers",
                    "Fast Turnaround Time",
                    "PAN India Service",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 size={20} className="text-red-600" />

                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* RIGHT SIDE */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
                <h3 className="text-3xl font-bold text-gray-900">
                  Send Us an Inquiry
                </h3>

                <p className="mt-3 text-gray-600">
                  Fill out the form below and our team will get back to you
                  shortly.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Full Name *
                      </label>

                      <input
                        type="text"
                        placeholder="John Doe"
                        name="fullName"
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Company Name
                      </label>

                      <input
                        type="text"
                        placeholder="ABC Pvt Ltd"
                        name="company"
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600"
                      />
                    </div>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Email Address *
                      </label>

                      <input
                        type="email"
                        placeholder="you@example.com"
                        name="email"
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Mobile Number *
                      </label>

                      <input
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        name="mobile"
                        required
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600"
                      />
                    </div>
                  </div>{" "}
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Select Service *
                    </label>

                    <select
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-red-600"
                      defaultValue=""
                      name="service"
                      required
                    >
                      <option value="" disabled>
                        Choose a Service
                      </option>
                      <option>VFD Repair</option>
                      <option>VFD Sales</option>
                      <option>Annual Maintenance Contract (AMC)</option>
                      <option>Industrial Automation</option>
                      <option>Commissioning</option>
                      <option>Installation</option>
                      <option>Technical Support</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Your Message *
                    </label>

                    <textarea
                      rows={6}
                      placeholder="Tell us about your project or service requirement..."
                      name="message"
                      required
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-red-600 resize-none"
                    />
                  </div>
                  <label className="flex items-start gap-3 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      name="privacyConsent"
                      required
                      className="mt-1 h-4 w-4 accent-red-600"
                    />

                    <span>
                      I agree to the{" "}
                      <span className="font-semibold text-red-600 cursor-pointer hover:underline">
                        Privacy Policy
                      </span>{" "}
                      and consent to Indiana Drives contacting me regarding my
                      inquiry.
                    </span>
                  </label>
                  {formMessage && (
                    <p className="text-sm font-medium text-center text-gray-700">
                      {formMessage}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-xl bg-red-600 px-6 py-4 font-semibold text-white transition-all duration-300 hover:bg-red-700 hover:shadow-lg disabled:opacity-60"
                  >
                    {isSubmitting ? "Submitting..." : "Send Inquiry"}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
              Our Location
            </span>

            <h2 className="mt-5 text-4xl font-bold text-gray-900">
              Visit Our Office
            </h2>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              We're always happy to discuss your industrial automation, VFD
              repair and maintenance requirements.
            </p>
          </motion.div>

          {/* Grid */}
          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            {/* Google Map */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{ scale: 1.01 }}
              className="overflow-hidden rounded-3xl border border-gray-200 shadow-lg"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4704.495575370806!2d73.02793367606154!3d19.043781682154158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c39c9527f627%3A0x22586c58d1b8d37a!2sIndiana%20Drives%20%26%20Engineering%20Pvt.%20Ltd.!5e1!3m2!1sen!2sin!4v1781861044228!5m2!1sen!2sin"
                width="600"
                height="600"
                // style="border:0;"
                // allowfullscreen=""
                loading="lazy"
                // referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </motion.div>

            {/* Office Details */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-3xl border border-gray-200 bg-gray-50 p-8"
            >
              <h3 className="text-3xl font-bold text-gray-900">
                Indiana Drives
              </h3>

              <p className="mt-3 text-gray-600 leading-7">
                Trusted Industrial Automation & VFD Repair Partner serving
                industries with quality engineering solutions since 2006.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex gap-4">
                  <div className="rounded-xl bg-red-100 p-3">
                    <MapPin className="text-red-600" />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Office Address
                    </h4>

                    <p className="mt-1 text-gray-600">
                      Panvel, Navi Mumbai, Maharashtra, India
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="rounded-xl bg-red-100 p-3">
                    <Phone className="text-red-600" />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">Call Us</h4>

                    <p className="mt-1 text-gray-600">+91 XXXXX XXXXX</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="rounded-xl bg-red-100 p-3">
                    <Mail className="text-red-600" />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>

                    <p className="mt-1 text-gray-600">info@indianadrives.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="rounded-xl bg-red-100 p-3">
                    <Clock3 className="text-red-600" />
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Working Hours
                    </h4>

                    <p className="mt-1 text-gray-600">Monday - Saturday</p>

                    <p className="text-gray-600">9:30 AM - 6:30 PM</p>
                  </div>
                </div>
              </div>

              {/* Buttons */}

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="YOUR_GOOGLE_MAP_LINK"
                  target="_blank"
                  className="inline-flex items-center rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                  Get Directions
                  <ArrowUpRight className="ml-2 h-5 w-5" />
                </a>

                <a
                  href="tel:+919876543210"
                  className="rounded-xl border border-gray-300 px-6 py-3 font-semibold transition hover:border-red-600 hover:text-red-600"
                >
                  Call Now
                </a>
              </div>
            </motion.div>
          </div>

          {/* Service Area */}

          <div className="mt-20">
            <h3 className="text-center text-3xl font-bold text-gray-900">
              Service Coverage
            </h3>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {locations.map((city) => (
                <span
                  key={city}
                  className="rounded-full border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition-all duration-300 hover:border-red-600 hover:bg-red-600 hover:text-white"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

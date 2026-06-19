"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CalendarDays, User2 } from "lucide-react";

export default function BlogHero() {
  return (
    <main>
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-flex rounded-full bg-red-50 text-red-600 px-4 py-2 text-sm font-semibold">
              Indiana Drives Blog
            </span>

            <h1 className="mt-6 text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Industrial Insights,
              <span className="text-red-600"> Repair Tips</span> & Automation
              News
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Explore expert articles on Variable Frequency Drives (VFD),
              Industrial Automation, Preventive Maintenance, Troubleshooting,
              Energy Saving and much more.
            </p>

            {/* Search */}
            <div className="mt-10 flex items-center bg-white border border-gray-300 rounded-full p-2 shadow-sm">
              <Search className="ml-4 text-gray-500" size={20} />

              <input
                type="text"
                placeholder="Search articles..."
                className="flex-1 px-4 py-3 outline-none"
              />

              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full transition">
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Heading */}
          <div className="mb-10 flex items-center justify-between">
            <div>
              <span className="inline-block rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
                Featured Article
              </span>

              <h2 className="mt-4 text-4xl font-bold text-gray-900">
                Latest Insights
              </h2>
            </div>

            <Link
              href="/blog"
              className="hidden md:flex items-center gap-2 text-red-600 font-semibold hover:gap-3 transition-all"
            >
              View All
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Featured Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ y: -5 }}
            className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div className="grid lg:grid-cols-2">
              {/* Image */}
              <div className="overflow-hidden">
                <Image
                  src="/blog/blog1.webp"
                  alt="Featured Blog"
                  width={800}
                  height={600}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <span className="inline-block w-fit rounded-full bg-red-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-600">
                  VFD Repair
                </span>

                <h3 className="mt-5 text-3xl font-bold text-gray-900 leading-tight">
                  7 Common VFD Failures and How Preventive Maintenance Can Save
                  Your Production Line
                </h3>

                <p className="mt-6 text-gray-600 leading-8">
                  Learn the most common reasons behind Variable Frequency Drive
                  failures, how preventive maintenance reduces downtime, and the
                  best practices followed by industrial automation experts.
                </p>

                {/* Meta */}
                <div className="mt-8 flex flex-wrap gap-6 text-gray-500 text-sm">
                  <div className="flex items-center gap-2">
                    <CalendarDays size={18} />
                    June 19, 2026
                  </div>

                  <div className="flex items-center gap-2">
                    <User2 size={18} />
                    Indiana Drives
                  </div>
                </div>

                <Link
                  href="/blog/vfd-failures"
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-red-600 px-6 py-3 font-semibold text-red-600 transition-all duration-300 hover:bg-red-600 hover:text-white"
                >
                  Read Full Article
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

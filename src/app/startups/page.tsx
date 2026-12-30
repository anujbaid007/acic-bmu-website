"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Search, Rocket, Building2, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { Spotlight } from "@/components/ui/spotlight";
import { portfolioStartups, earlierStartups } from "@/data/startups";

const startups = [...portfolioStartups, ...earlierStartups];

const categories = ["All", "SISFS Startups", "SAMRIDH Startups", "Genesis Startups"];

const stats = [
  { end: 135, suffix: "+", label: "Startups Supported" },
  { end: 125, suffix: " Cr+", prefix: "₹", label: "Funding Raised" },
  { end: 1000, suffix: " Cr+", prefix: "₹", label: "Combined Valuation" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function StartupsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = startups.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      (s.founder ?? "").toLowerCase().includes(search.toLowerCase()) ||
      s.desc.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" ||
      (activeCategory === "SISFS Startups" && s.category === "SISF") ||
      (activeCategory === "SAMRIDH Startups" && s.category === "SAMRIDH") ||
      (activeCategory === "Genesis Startups" && s.category === "Genesis");

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-light pt-32 pb-24 lg:pt-40 lg:pb-32">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#e67e22" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest uppercase bg-white/10 text-white/80 rounded-full mb-4">
              Our Portfolio
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Startups We&apos;ve Nurtured
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto mb-12">
              From bold ideas to thriving ventures — discover the startups building the future with our support.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-3 lg:gap-6 max-w-4xl mx-auto"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-sm rounded-2xl px-1 py-6 border border-white/10"
              >
                <AnimatedCounter
                  end={stat.end}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  label={stat.label}
                  light
                />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-10 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6 mb-10"
          >
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="text"
                placeholder="Search startups by name, founder, or sector..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border border-border bg-section-alt focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm"
              />
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-primary text-white shadow-md"
                      : "bg-section-alt text-text-muted hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Results count */}
          <p className="text-sm text-text-muted mb-6">
            Showing {filtered.length} startup{filtered.length !== 1 ? "s" : ""}
          </p>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((startup, i) => (
                <motion.div
                  key={startup.name}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  layout
                  className="group"
                >
                  <div className="bg-white rounded-2xl p-6 h-full flex flex-col border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                    {/* Logo */}
                    <div className="w-full h-24 mb-4 p-3 flex items-center justify-center rounded-xl bg-white border border-border/50 overflow-hidden">
                      {startup.logo ? (
                        <Image
                          src={startup.logo}
                          alt={startup.name}
                          width={220}
                          height={96}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <Building2 className="w-6 h-6 text-primary/50" />
                      )}
                    </div>

                    {/* Info */}
                    <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors mb-1">
                      {startup.name}
                    </h3>
                    {startup.founder && (
                      <p className="text-xs text-text-muted mb-2">
                        {startup.founder} &middot; {startup.year}
                      </p>
                    )}
                    <p className="text-sm text-text-muted leading-relaxed">
                      {startup.desc}
                    </p>
                    {startup.website && (
                      <a
                        href={startup.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit website of ${startup.name} (opens in a new tab)`}
                        className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                      >
                        Visit website <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-text-muted text-lg">No startups found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 lg:py-20 bg-section-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            label="Join Our Ecosystem"
            title="Have an Innovative Idea?"
            description="Apply to our incubation programme and get access to mentorship, funding, infrastructure, and a thriving community of innovators."
          />
          <motion.a
            href="/programs/incubation"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-colors shadow-lg shadow-primary/25"
          >
            Apply for Incubation <Rocket className="w-4 h-4" />
          </motion.a>
        </div>
      </section>
    </>
  );
}
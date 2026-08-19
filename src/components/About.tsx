"use client";

import { motion } from "framer-motion";
import { Target, Eye, Lightbulb } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const cards = [
  {
    title: "Our Mission",
    description:
      "Deliver efficient, scalable and user-centric business solutions using cutting-edge technology and high industry standards.",
    icon: Target,
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Our Vision",
    description:
      "Technology should empower businesses to achieve their full potential through innovative digital solutions.",
    icon: Eye,
    color: "from-brand-500 to-blue-400",
  },
  {
    title: "Our Approach",
    description:
      "Transform ideas into reliable, high-quality digital solutions while building long-term client relationships.",
    icon: Lightbulb,
    color: "from-cyan-500 to-blue-500",
  },
];

export default function About() {
  return (
    <section id="about-us" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="About Us"
          subtitle="A dynamic, research-driven company founded by industry experts with deep expertise in mobile app and web development."
        />

        {/* Company Introduction */}
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center mb-20">
            <p
              className="text-lg md:text-xl text-gray-600 leading-relaxed"
              style={{ fontFamily: "Inter" }}
            >
              Akuveera Technologies is a dynamic, research-driven company founded by industry experts
              with deep expertise in mobile app and web development. We focus on transforming ideas
              into high-quality mobile and web solutions, leveraging cutting-edge tools and technologies
              to deliver scalable, secure, and innovative digital products that drive real business impact.
            </p>
          </div>
        </ScrollReveal>

        {/* Animated Logo */}
        <ScrollReveal>
          <div className="flex justify-center mb-20">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand-500/20 to-cyan-500/20 rounded-3xl blur-3xl scale-110" />
              <div className="relative bg-brand-950 rounded-3xl p-8 md:p-12 border border-brand-800/30">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
                    <span className="text-white font-bold text-3xl" style={{ fontFamily: "Poppins" }}>A</span>
                  </div>
                  <div>
                    <span className="text-2xl font-bold text-white" style={{ fontFamily: "Poppins" }}>
                      AKUVEERA
                    </span>
                    <span className="block text-xs tracking-[0.3em] text-blue-300" style={{ fontFamily: "Inter" }}>
                      TECHNOLOGIES PVT LTD
                    </span>
                  </div>
                </div>
                <div className="mt-4 w-full h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
                <p className="mt-4 text-blue-200/60 text-sm" style={{ fontFamily: "Inter" }}>
                  Transforming Ideas Into Digital Excellence
                </p>
              </div>
            </motion.div>
          </div>
        </ScrollReveal>

        {/* Mission, Vision, Approach Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <ScrollReveal key={card.title} delay={index * 0.15}>
              <motion.div
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-500 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
                <div className="relative bg-white rounded-2xl p-8 shadow-lg shadow-black/5 border border-gray-100 group-hover:border-brand-200 transition-all duration-300">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-6 shadow-lg`}>
                    <card.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3
                    className="text-xl font-bold text-brand-950 mb-4"
                    style={{ fontFamily: "Poppins" }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="text-gray-500 leading-relaxed"
                    style={{ fontFamily: "Inter" }}
                  >
                    {card.description}
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

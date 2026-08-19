"use client";

import { motion } from "framer-motion";
import {
  Puzzle,
  DollarSign,
  Headphones,
  TrendingUp,
  Clock,
  Award,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const reasons = [
  {
    icon: Puzzle,
    title: "Tailored for Your Vision",
    description: "Custom solutions designed specifically around your unique business requirements and goals.",
  },
  {
    icon: DollarSign,
    title: "Smart Pricing, No Surprises",
    description: "Transparent, competitive pricing with no hidden costs. You know exactly what you are paying for.",
  },
  {
    icon: Headphones,
    title: "Always-On Support",
    description: "Round-the-clock technical support and maintenance to keep your systems running smoothly.",
  },
  {
    icon: TrendingUp,
    title: "Built for Real Business Impact",
    description: "Solutions engineered to deliver measurable results and drive tangible business growth.",
  },
  {
    icon: Clock,
    title: "Deadline-Driven Delivery",
    description: "We respect your timelines. Our agile processes ensure on-time, every-time project delivery.",
  },
  {
    icon: Award,
    title: "Experience & Innovation",
    description: "A team of seasoned experts combining deep industry experience with cutting-edge innovation.",
  },
];

export default function WhyPartner() {
  return (
    <section className="py-24 md:py-32 section-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Why Partner with Akuveera?"
          subtitle="We combine expertise, innovation, and dedication to deliver technology solutions that make a real difference."
          light
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <ScrollReveal key={reason.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-brand-500/20 to-cyan-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
                <div className="relative glass-dark rounded-2xl p-8 h-full group-hover:border-brand-500/30 transition-all duration-300">
                  <motion.div
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-brand-500 to-cyan-500 flex items-center justify-center mb-6 shadow-lg shadow-brand-500/20"
                  >
                    <reason.icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <h3
                    className="text-xl font-bold text-white mb-3"
                    style={{ fontFamily: "Poppins" }}
                  >
                    {reason.title}
                  </h3>
                  <p
                    className="text-blue-200/60 leading-relaxed"
                    style={{ fontFamily: "Inter" }}
                  >
                    {reason.description}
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

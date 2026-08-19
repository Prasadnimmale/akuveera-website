"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  UtensilsCrossed,
  Building2,
  Receipt,
  Truck,
  Code,
  Home,
  GraduationCap,
  Hotel,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const keyProducts = [
  { name: "E-Commerce App", icon: ShoppingCart },
  { name: "Food Delivery App", icon: UtensilsCrossed },
  { name: "Hospital Management", icon: Building2 },
  { name: "Billing Software", icon: Receipt },
  { name: "Transportation & Logistics", icon: Truck },
  { name: "Customised Softwares", icon: Code },
  { name: "Real Estate Platforms", icon: Home },
  { name: "Education & E-learning", icon: GraduationCap },
  { name: "Hotel Booking Software", icon: Hotel },
];

export default function KeyProducts() {
  const duplicated = [...keyProducts, ...keyProducts];

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <ScrollReveal>
          <h2
            className="text-3xl md:text-4xl font-bold text-center text-brand-950"
            style={{ fontFamily: "Poppins" }}
          >
            Key <span className="text-gradient">Products</span>
          </h2>
        </ScrollReveal>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10" />

        <div className="flex animate-marquee hover:[animation-play-state:paused]">
          {duplicated.map((product, index) => {
            const Icon = product.icon;
            return (
              <motion.div
                key={`${product.name}-${index}`}
                whileHover={{ y: -4, scale: 1.03 }}
                transition={{ duration: 0.2 }}
                className="flex-shrink-0 mx-3"
              >
                <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-brand-200 transition-all duration-300 cursor-pointer group">
                  <div className="w-10 h-10 rounded-lg bg-brand-50 group-hover:bg-brand-500 flex items-center justify-center transition-colors duration-300">
                    <Icon className="w-5 h-5 text-brand-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <span
                    className="text-sm font-medium text-gray-700 group-hover:text-brand-600 whitespace-nowrap transition-colors"
                    style={{ fontFamily: "Inter" }}
                  >
                    {product.name}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

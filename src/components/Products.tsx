"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  Building2,
  Truck,
  CalendarDays,
  Home,
  Receipt,
  Users,
  UtensilsCrossed,
  ArrowRight,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const products = [
  {
    title: "E-Commerce Websites",
    description:
      "Custom e-commerce platforms with secure payments, inventory management and seamless shopping experiences.",
    icon: ShoppingCart,
    color: "from-blue-500 to-cyan-400",
    image: "/images/product-ecommerce.jpg",
  },
  {
    title: "Hospital Management",
    description:
      "Systems for booking, billing and operational management for hospitals and healthcare environments.",
    icon: Building2,
    color: "from-purple-500 to-blue-400",
    image: "/images/product-hospital.jpg",
  },
  {
    title: "Transportation & Logistics",
    description:
      "Fleet management, route planning and real-time tracking solutions for efficient logistics operations.",
    icon: Truck,
    color: "from-blue-600 to-blue-400",
    image: "/images/product-logistics.jpg",
  },
  {
    title: "Event Management",
    description:
      "Platforms for planning, registration, ticketing, schedules and attendee engagement.",
    icon: CalendarDays,
    color: "from-cyan-500 to-blue-500",
    image: "/images/product-events.jpg",
  },
  {
    title: "Real Estate Platforms",
    description:
      "Property listing, search and virtual-tour solutions for the modern real estate market.",
    icon: Home,
    color: "from-blue-500 to-purple-400",
    image: "/images/product-realestate.jpg",
  },
  {
    title: "Billing Software",
    description:
      "Billing and payment tracking software for streamlined financial management and invoicing.",
    icon: Receipt,
    color: "from-blue-600 to-cyan-400",
    image: "/images/product-billing.jpg",
  },
  {
    title: "Job Portal Platforms",
    description:
      "Platforms connecting employers and job seekers through listings, applications and recruitment management.",
    icon: Users,
    color: "from-purple-400 to-blue-500",
    image: "/images/product-jobs.jpg",
  },
  {
    title: "Food Delivery Platforms",
    description:
      "Food ordering and delivery solutions with tracking, secure payments, customizable menus and recommendations.",
    icon: UtensilsCrossed,
    color: "from-blue-400 to-cyan-300",
    image: "/images/product-food.jpg",
  },
];

function ProductCard({ product, index }: { product: typeof products[0]; index: number }) {
  const Icon = product.icon;
  return (
    <ScrollReveal delay={index * 0.1}>
      <motion.div
        whileHover={{ y: -12, scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="group relative h-full"
      >
        {/* Glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/20 to-cyan-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
        <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-black/5 border border-gray-100 group-hover:border-brand-200 transition-all duration-300 h-full flex flex-col">
          {/* Top image */}
          <div className="relative h-72 overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
          {/* Content */}
          <div className="p-10 flex-1 flex flex-col">
            <h3
              className="text-3xl font-bold text-brand-950 mb-4"
              style={{ fontFamily: "Poppins" }}
            >
              {product.title}
            </h3>
            <p
              className="text-gray-500 text-lg leading-relaxed flex-1"
              style={{ fontFamily: "Inter" }}
            >
              {product.description}
            </p>
            <motion.button
              whileHover={{ x: 5 }}
              className="flex items-center gap-2 text-brand-600 font-semibold text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ fontFamily: "Inter" }}
            >
              Learn More
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </ScrollReveal>
  );
}

export default function Products() {
  return (
    <section id="products" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Products"
          subtitle="Pre-built, customizable solutions designed to accelerate your digital transformation across industries."
        />

        <div className="space-y-12">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

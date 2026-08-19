"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const footerLinks = {
  company: [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about-us" },
    { name: "Services", href: "#services" },
    { name: "Products", href: "#products" },
    { name: "Careers", href: "#careers" },
    { name: "Contact Us", href: "#contact-us" },
  ],
  services: [
    "Web Development",
    "Mobile App Development",
    "CRM & ERP Solutions",
    "AI, ML & Web3",
    "Cloud Hosting Solutions",
    "Cyber Security",
  ],
  products: [
    "E-Commerce Websites",
    "Hospital Management",
    "Transportation & Logistics",
    "Event Managements",
    "Real Estate Platforms",
    "Billing Software",
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <ScrollReveal delay={0}>
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-500 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg" style={{ fontFamily: "Poppins" }}>A</span>
              </div>
              <div>
                <span className="text-lg font-bold" style={{ fontFamily: "Poppins" }}>AKUVEERA</span>
                <span className="block text-[10px] tracking-[0.2em] text-blue-300" style={{ fontFamily: "Inter" }}>
                  TECHNOLOGIES PVT LTD
                </span>
              </div>
            </div>
            <p
              className="text-blue-200/50 text-sm leading-relaxed max-w-sm mb-6"
              style={{ fontFamily: "Inter" }}
            >
              A dynamic, research-driven technology company transforming ideas into high-quality
              digital solutions. We deliver scalable, secure, and innovative products that drive
              real business impact.
            </p>
            <div className="space-y-3">
              <a href="mailto:info@akuveeratechnologies.com" className="flex items-center gap-3 text-sm text-blue-200/50 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                info@akuveeratechnologies.com
              </a>
              <div className="flex items-center gap-3 text-sm text-blue-200/50">
                <Phone className="w-4 h-4" />
                [Your Phone Number]
              </div>
              <div className="flex items-center gap-3 text-sm text-blue-200/50">
                <MapPin className="w-4 h-4" />
                [Your Office Address]
              </div>
            </div>
          </div>
          </ScrollReveal>

          {/* Quick Links */}
          <ScrollReveal delay={0.1}>
          <div>
            <h4
              className="text-sm font-semibold tracking-wider text-white mb-6"
              style={{ fontFamily: "Poppins" }}
            >
              QUICK LINKS
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="text-sm text-blue-200/50 hover:text-white transition-colors flex items-center gap-1 group"
                    style={{ fontFamily: "Inter" }}
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
          </ScrollReveal>

          {/* Services */}
          <ScrollReveal delay={0.2}>
          <div>
            <h4
              className="text-sm font-semibold tracking-wider text-white mb-6"
              style={{ fontFamily: "Poppins" }}
            >
              SERVICES
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((service) => (
                <li key={service}>
                  <motion.a
                    href="#services"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="text-sm text-blue-200/50 hover:text-white transition-colors cursor-pointer"
                    style={{ fontFamily: "Inter" }}
                  >
                    {service}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
          </ScrollReveal>

          {/* Products */}
          <ScrollReveal delay={0.3}>
          <div>
            <h4
              className="text-sm font-semibold tracking-wider text-white mb-6"
              style={{ fontFamily: "Poppins" }}
            >
              PRODUCTS
            </h4>
            <ul className="space-y-3">
              {footerLinks.products.map((product) => (
                <li key={product}>
                  <motion.a
                    href="#products"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="text-sm text-blue-200/50 hover:text-white transition-colors cursor-pointer"
                    style={{ fontFamily: "Inter" }}
                  >
                    {product}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
          </ScrollReveal>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-sm text-blue-200/40"
            style={{ fontFamily: "Inter" }}
          >
            &copy; 2026 Akuveera Technologies Pvt Ltd. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-blue-200/40 hover:text-white transition-colors"
                style={{ fontFamily: "Inter" }}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

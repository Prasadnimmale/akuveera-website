"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Globe,
  Smartphone,
  Cloud,
  Shield,
  Code,
  Megaphone,
  Palette,
  Brain,
  Server,
  Settings,
} from "lucide-react";

const services = [
  { name: "Web Development", icon: Globe },
  { name: "Technical Consulting", icon: Settings },
  { name: "DevOps & Automation", icon: Server },
  { name: "Mobile App Development", icon: Smartphone },
  { name: "CRM & ERP Solutions", icon: Settings },
  { name: "AI, ML, Web3", icon: Brain },
  { name: "Digital Marketing", icon: Megaphone },
  { name: "Cyber Security", icon: Shield },
  { name: "UI/UX", icon: Palette },
  { name: "Graphic Designing", icon: Palette },
  { name: "Cloud Hosting Solutions", icon: Cloud },
];

const products = [
  "E-Commerce Websites",
  "Hospital Management",
  "Transportation & Logistics",
  "Event Managements",
  "Real Estate Platforms",
  "Billing Software",
  "Job Portal Platforms",
  "Food Delivery Platforms",
];

const navLinks = ["Home", "About Us", "Services", "Products", "Careers", "Contact Us"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setActiveDropdown(null);
    const el = document.getElementById(id.toLowerCase().replace(/\s+/g, "-"));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-gray-100"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => scrollToSection("Home")}
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-500 to-cyan-glow flex items-center justify-center">
                <span className="text-white font-bold text-lg" style={{ fontFamily: "Poppins" }}>A</span>
              </div>
              <div>
                <span
                  className={`text-lg font-bold tracking-tight ${
                    scrolled ? "text-brand-950" : "text-white"
                  }`}
                  style={{ fontFamily: "Poppins" }}
                >
                  AKUVEERA
                </span>
                <span
                  className={`block text-[10px] tracking-[0.2em] ${
                    scrolled ? "text-brand-600" : "text-blue-300"
                  }`}
                  style={{ fontFamily: "Inter" }}
                >
                  TECHNOLOGIES PVT LTD
                </span>
              </div>
            </motion.div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link}
                  className="relative"
                  onMouseEnter={() => (link === "Services" || link === "Products") && setActiveDropdown(link)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => scrollToSection(link)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 flex items-center gap-1 ${
                      scrolled
                        ? "text-gray-700 hover:text-brand-600 hover:bg-brand-50"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    }`}
                    style={{ fontFamily: "Inter" }}
                  >
                    {link}
                    {(link === "Services" || link === "Products") && (
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          activeDropdown === link ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>

                  {/* Desktop Dropdown */}
                  <AnimatePresence>
                    {activeDropdown === link && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-0 mt-1 w-72 bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl shadow-black/10 border border-gray-100 overflow-hidden"
                      >
                        <div className="p-2">
                          {(link === "Services" ? services : products.map((p) => ({ name: p, icon: Code }))).map(
                            (item, idx) => (
                              <motion.button
                                key={item.name}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.03 }}
                                onClick={() => scrollToSection(link)}
                                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-600 transition-all duration-200 group"
                                style={{ fontFamily: "Inter" }}
                              >
                                {"icon" in item && item.icon && (
                                  <item.icon className="w-4 h-4 text-brand-500 group-hover:text-brand-600 transition-colors" />
                                )}
                                {item.name}
                              </motion.button>
                            )
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("Contact Us")}
                className="px-6 py-2.5 bg-gradient-to-r from-brand-600 to-brand-500 text-white text-sm font-medium rounded-lg shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all duration-300"
                style={{ fontFamily: "Inter" }}
              >
                Get Started
              </motion.button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled ? "text-gray-700 hover:bg-gray-100" : "text-white hover:bg-white/10"
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-white lg:hidden"
          >
            <div className="pt-24 px-6 pb-8 h-full overflow-y-auto">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  {(link === "Services" || link === "Products") ? (
                    <div>
                      <button
                        onClick={() =>
                          setMobileAccordion(mobileAccordion === link ? null : link)
                        }
                        className="w-full flex items-center justify-between py-4 text-lg font-semibold text-gray-900 border-b border-gray-100"
                        style={{ fontFamily: "Poppins" }}
                      >
                        {link}
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-300 ${
                            mobileAccordion === link ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileAccordion === link && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="py-2 pl-4">
                              {(link === "Services" ? services : products.map((p) => ({ name: p, icon: Code }))).map(
                                (item) => (
                                  <button
                                    key={item.name}
                                    onClick={() => scrollToSection(link)}
                                    className="w-full text-left py-2.5 text-sm text-gray-600 hover:text-brand-600 transition-colors"
                                    style={{ fontFamily: "Inter" }}
                                  >
                                    {item.name}
                                  </button>
                                )
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <button
                      onClick={() => scrollToSection(link)}
                      className="w-full text-left py-4 text-lg font-semibold text-gray-900 border-b border-gray-100 hover:text-brand-600 transition-colors"
                      style={{ fontFamily: "Poppins" }}
                    >
                      {link}
                    </button>
                  )}
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-8"
              >
                <button
                  onClick={() => scrollToSection("Contact Us")}
                  className="w-full py-3 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-medium rounded-lg shadow-lg"
                  style={{ fontFamily: "Inter" }}
                >
                  Get Started
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Loader2,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const serviceOptions = [
  "Web Development",
  "Mobile App Development",
  "CRM & ERP Solutions",
  "AI, ML & Web3",
  "Digital Marketing",
  "Cyber Security",
  "Cloud Hosting Solutions",
  "DevOps & Automation",
  "UI/UX Design",
  "Technical Consulting",
  "Graphic Designing",
];

export default function Contact() {
  const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    setTimeout(() => {
      setFormState("success");
      setTimeout(() => setFormState("idle"), 3000);
      setFormData({ name: "", email: "", phone: "", company: "", service: "", message: "" });
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact-us" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Let's Build Something Great Together"
          subtitle="Ready to transform your business with cutting-edge technology? Get in touch with our team."
        />

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Info */}
          <ScrollReveal direction="left">
            <div className="space-y-8">
              <div>
                <h3
                  className="text-2xl font-bold text-brand-950 mb-4"
                  style={{ fontFamily: "Poppins" }}
                >
                  Get in Touch
                </h3>
                <p
                  className="text-gray-500 leading-relaxed"
                  style={{ fontFamily: "Inter" }}
                >
                  We are here to help you navigate your digital transformation journey.
                  Reach out to us for a free consultation and discover how we can bring
                  your vision to life.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    label: "Email Us",
                    value: "info@akuveeratechnologies.com",
                  },
                  {
                    icon: Phone,
                    label: "Call Us",
                    value: "[Your Phone Number]",
                  },
                  {
                    icon: MapPin,
                    label: "Visit Us",
                    value: "[Your Office Address]",
                  },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-4 group cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-50 group-hover:bg-brand-500 flex items-center justify-center transition-all duration-300">
                      <item.icon className="w-5 h-5 text-brand-500 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <p
                        className="text-sm text-gray-400 mb-1"
                        style={{ fontFamily: "Inter" }}
                      >
                        {item.label}
                      </p>
                      <p
                        className="text-gray-700 font-medium"
                        style={{ fontFamily: "Inter" }}
                      >
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social placeholder */}
              <div className="pt-6 border-t border-gray-100">
                <p
                  className="text-sm text-gray-400 mb-3"
                  style={{ fontFamily: "Inter" }}
                >
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {["LinkedIn", "Twitter", "Instagram"].map((social) => (
                    <div
                      key={social}
                      className="px-4 py-2 bg-gray-50 rounded-lg text-sm text-gray-500 hover:bg-brand-50 hover:text-brand-600 transition-all cursor-pointer"
                      style={{ fontFamily: "Inter" }}
                    >
                      {social}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right - Form */}
          <ScrollReveal direction="right">
            <form
              onSubmit={handleSubmit}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100"
            >
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-2"
                    style={{ fontFamily: "Inter" }}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-sm"
                    style={{ fontFamily: "Inter" }}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-2"
                    style={{ fontFamily: "Inter" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-sm"
                    style={{ fontFamily: "Inter" }}
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-2"
                    style={{ fontFamily: "Inter" }}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-sm"
                    style={{ fontFamily: "Inter" }}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-2"
                    style={{ fontFamily: "Inter" }}
                  >
                    Company Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-sm"
                    style={{ fontFamily: "Inter" }}
                    placeholder="Your company"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label
                  className="block text-sm font-medium text-gray-700 mb-2"
                  style={{ fontFamily: "Inter" }}
                >
                  Select Service
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-sm appearance-none"
                  style={{ fontFamily: "Inter" }}
                >
                  <option value="">Select a service</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label
                  className="block text-sm font-medium text-gray-700 mb-2"
                  style={{ fontFamily: "Inter" }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all text-sm resize-none"
                  style={{ fontFamily: "Inter" }}
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={formState === "loading"}
                className="w-full py-4 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-semibold rounded-xl shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
                style={{ fontFamily: "Inter" }}
              >
                {formState === "loading" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : formState === "success" ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Settings,
  Server,
  Smartphone,
  Brain,
  Megaphone,
  Shield,
  Palette,
  Cloud,
  ArrowRight,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const services = [
  {
    title: "Web Development",
    description:
      "Crafting powerful, responsive websites and web applications using cutting-edge technologies. From corporate portals to dynamic platforms, we deliver pixel-perfect digital experiences that drive business growth.",
    icon: Globe,
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Mobile App Development",
    description:
      "Building high-performance native and cross-platform mobile applications for iOS and Android. Our solutions deliver seamless user experiences with intuitive interfaces and robust functionality.",
    icon: Smartphone,
    color: "from-purple-500 to-blue-400",
  },
  {
    title: "CRM & ERP Solutions",
    description:
      "Streamlining business operations with custom enterprise resource planning and customer relationship management solutions. Automate workflows, enhance productivity, and make data-driven decisions.",
    icon: Settings,
    color: "from-blue-600 to-blue-400",
  },
  {
    title: "AI, ML & Web3",
    description:
      "Harnessing artificial intelligence, machine learning, and blockchain technologies to build intelligent, future-ready solutions. From predictive analytics to decentralized applications.",
    icon: Brain,
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Digital Marketing",
    description:
      "Driving measurable growth through strategic digital campaigns, SEO optimization, social media marketing, and data-driven marketing solutions that maximize your online presence and ROI.",
    icon: Megaphone,
    color: "from-blue-500 to-purple-400",
  },
  {
    title: "Cyber Security",
    description:
      "Protecting your digital assets with advanced threat detection, vulnerability assessment, penetration testing, and comprehensive security protocols. Safeguard your business against evolving cyber threats.",
    icon: Shield,
    color: "from-blue-700 to-cyan-400",
  },
  {
    title: "Cloud Hosting Solutions",
    description:
      "Scalable, secure cloud infrastructure solutions ensuring 99.9% uptime and seamless business continuity. From migration to management, we optimize your cloud environment for peak performance.",
    icon: Cloud,
    color: "from-blue-400 to-cyan-300",
  },
  {
    title: "DevOps & Automation",
    description:
      "Accelerating software delivery with CI/CD pipelines, containerization, infrastructure automation, and monitoring solutions. Reduce deployment times and enhance operational efficiency.",
    icon: Server,
    color: "from-blue-600 to-blue-300",
  },
  {
    title: "UI/UX Design",
    description:
      "Creating intuitive, user-centered designs that elevate digital experiences. Our design philosophy combines aesthetics with functionality to deliver interfaces that users love.",
    icon: Palette,
    color: "from-purple-400 to-blue-400",
  },
];

function ServiceVisual({ service, index }: { service: typeof services[0]; index: number }) {
  const Icon = service.icon;
  return (
    <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-brand-950 to-navy-light">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-transparent" />
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: "linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>
      {/* Floating elements */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute w-48 h-48 border border-blue-400/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute w-32 h-32 border border-cyan-400/10 rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="relative z-10"
        >
          <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center shadow-2xl`}>
            <Icon className="w-10 h-10 text-white" />
          </div>
        </motion.div>
      </div>
      {/* Corner decorations */}
      {[...Array(4)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
          className="absolute w-2 h-2 bg-blue-400/30 rounded-full"
          style={{
            left: i < 2 ? "10%" : "85%",
            top: i % 2 === 0 ? "15%" : "80%",
          }}
        />
      ))}
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Services"
          subtitle="Comprehensive technology solutions tailored to transform your business and accelerate digital growth."
        />

        <div className="space-y-24 md:space-y-32">
          {services.map((service, index) => (
            <ScrollReveal key={index} delay={0.1}>
              <div
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-12 items-center`}
              >
                {/* Visual */}
                <div className="w-full lg:w-1/2">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ServiceVisual service={service} index={index} />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <h3
                    className="text-3xl md:text-4xl font-bold text-brand-950"
                    style={{ fontFamily: "Poppins" }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-gray-500 text-lg leading-relaxed"
                    style={{ fontFamily: "Inter" }}
                  >
                    {service.description}
                  </p>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-brand-600 font-semibold group"
                    style={{ fontFamily: "Inter" }}
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

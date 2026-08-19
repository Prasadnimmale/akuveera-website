"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    title: "Web Development",
    description:
      "Crafting powerful, responsive websites and web applications using cutting-edge technologies. From corporate portals to dynamic platforms, we deliver pixel-perfect digital experiences that drive business growth.",
    subtitle: "Build. Launch. Scale.",
    bgImage: "/images/web-dev.jpg",
  },
  {
    title: "Mobile App Development",
    description:
      "Building high-performance native and cross-platform mobile applications for iOS and Android. Our solutions deliver seamless user experiences with intuitive interfaces and robust functionality.",
    subtitle: "Native & Cross-Platform",
    bgImage: "/images/mobile-dev.jpg",
  },
  {
    title: "CRM & ERP Solutions",
    description:
      "Streamlining business operations with custom enterprise resource planning and customer relationship management solutions. Automate workflows, enhance productivity, and make data-driven decisions.",
    subtitle: "Automate. Optimize. Grow.",
    bgImage: "/images/crm-erp.jpg",
  },
  {
    title: "AI, ML & Web3",
    description:
      "Harnessing artificial intelligence, machine learning, and blockchain technologies to build intelligent, future-ready solutions. From predictive analytics to decentralized applications.",
    subtitle: "Intelligent. Future-Ready.",
    bgImage: "/images/ai-ml.jpg",
  },
  {
    title: "Digital Marketing",
    description:
      "Driving measurable growth through strategic digital campaigns, SEO optimization, social media marketing, and data-driven advertising solutions that maximize your ROI.",
    subtitle: "Engage. Convert. Scale.",
    bgImage: "/images/marketing.jpg",
  },
  {
    title: "Cyber Security",
    description:
      "Protecting your digital assets with advanced threat detection, vulnerability assessment, penetration testing, and comprehensive security protocols for enterprise-grade protection.",
    subtitle: "Secure. Detect. Protect.",
    bgImage: "/images/security.jpg",
  },
  {
    title: "Cloud Hosting Solutions",
    description:
      "Scalable, secure cloud infrastructure solutions on AWS, Azure, and GCP that ensure 99.9% uptime, automated backups, and seamless business continuity across all platforms.",
    subtitle: "Reliable. Scalable. Fast.",
    bgImage: "/images/cloud.jpg",
  },
  {
    title: "DevOps & Automation",
    description:
      "Accelerating software delivery with CI/CD pipelines, Docker containerization, Kubernetes orchestration, and infrastructure-as-code automation for faster deployments.",
    subtitle: "Deploy. Monitor. Accelerate.",
    bgImage: "/images/devops.jpg",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
    setProgress(0);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [nextSlide]);

  useEffect(() => {
    setProgress(0);
  }, [current]);

  const slide = slides[current];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Dynamic background images with crossfade */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center hero-bg-transition"
          style={{ backgroundImage: `url(${slide.bgImage})` }}
        />
      </AnimatePresence>

      {/* Dark gradient overlays for text readability */}
      <div className="absolute inset-0 bg-gradient-to-l from-[#0a1628]/90 via-[#0a1628]/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/20 to-transparent" />

      {/* Background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: [0, 0.3, 0],
              y: [0, -100],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `${Math.random() * 30}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="flex items-center justify-end min-h-[80vh]">
          {/* Text Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="space-y-8 text-center max-w-3xl mr-0 lg:mr-16"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 mx-auto"
              >
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-blue-200 text-sm" style={{ fontFamily: "Inter", textShadow: "0 1px 8px rgba(0,0,0,0.4)" }}>
                  Akuveera Technologies Pvt Ltd
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
                style={{ fontFamily: "Poppins", textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
              >
                {slide.title.split(" ").map((word, i) => (
                  <span key={i} className="block">
                    {i === slide.title.split(" ").length - 1 ? (
                      <span className="text-gradient">{word}</span>
                    ) : (
                      word
                    )}
                  </span>
                ))}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="text-sm uppercase tracking-[0.3em] text-cyan-300/80 font-semibold"
                style={{ fontFamily: "Inter", textShadow: "0 1px 8px rgba(0,0,0,0.4)" }}
              >
                {slide.subtitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-blue-100/90 max-w-2xl mx-auto leading-relaxed"
                style={{ fontFamily: "Inter", textShadow: "0 1px 10px rgba(0,0,0,0.4)" }}
              >
                {slide.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex gap-4 justify-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-brand-500 to-cyan-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow"
                  style={{ fontFamily: "Inter", textShadow: "0 1px 4px rgba(0,0,0,0.3)" }}
                >
                  Explore Services
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all shadow-lg"
                  style={{ fontFamily: "Inter", textShadow: "0 1px 4px rgba(0,0,0,0.3)" }}
                >
                  Contact Us
                </motion.button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Progress indicators */}
      <div className="relative z-10 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className="relative h-1 rounded-full overflow-hidden bg-white/10"
              style={{ width: i === current ? "40px" : "20px" }}
            >
              {i === current && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-brand-400 to-cyan-400 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              )}
              {i < current && (
                <div className="absolute inset-0 bg-brand-500/50 rounded-full" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

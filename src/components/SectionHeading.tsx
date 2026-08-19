"use client";

import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  light = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <ScrollReveal className={`text-center mb-16 ${className}`}>
      <h2
        className={`font-[var(--font-poppins)] text-4xl md:text-5xl lg:text-6xl font-bold mb-4 ${
          light ? "text-white" : "text-brand-950"
        }`}
        style={{ fontFamily: "Poppins, sans-serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg md:text-xl max-w-3xl mx-auto ${
            light ? "text-blue-200" : "text-gray-500"
          }`}
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {subtitle}
        </p>
      )}
      <div className="flex justify-center mt-6">
        <div className="w-20 h-1 bg-gradient-to-r from-brand-500 to-cyan-glow rounded-full" />
      </div>
    </ScrollReveal>
  );
}

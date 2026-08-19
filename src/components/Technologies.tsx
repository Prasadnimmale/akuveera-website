"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

const techIcons: Record<string, { path: string; color: string }> = {
  "React.js": {
    path: "M12 13.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16",
    color: "#61DAFB",
  },
  "React Native": {
    path: "M12 13.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16",
    color: "#61DAFB",
  },
  "Next.js": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m4.5 14.5h-9v-1h9v1M16.5 15h-9v-1h9v1m0-2.5h-9v-1h9v1m0-2.5h-9v-1h9v1m0-2.5h-9v-1h9v1",
    color: "#FFFFFF",
  },
  "Angular": {
    path: "M12 2L2 7l2.5 15L12 22l7.5-3.5L22 7zm-1.5 15.5L7 7.5l-.5 7zm3 0l.5-7 3.5 10zm-3-8h3v3h-3z",
    color: "#DD0031",
  },
  "Ionic": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m4 14h-8v-1h8v1m0-2.5h-8v-1h8v1m0-2.5h-8v-1h8v1",
    color: "#3880FF",
  },
  "Node.js": {
    path: "M12 2l-1.5 2.6L12 7.3l1.5-2.7zm-4.9.4L4 7.5l1.2 2.1 3.1-1.8zm9.8 0l-3.1 2.2 3.1 1.8L20 7.5zm-9.8 4.1L5 13.6l2.2 1.3 1.1-3.4zm9.8 0l-2.2 1.5 1.1 3.4 2.2-1.3zm-7.4 4.1L6 18.5l3.4.8.9-4.1zm4.9 0l-.9 4.1 3.4-.8-2.5-3.3zM12 15l-2.1 3.5h4.2z",
    color: "#339933",
  },
  "Python": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m0 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8m-1-13h2v2h-2zm-3 0h2v2H8zm6 0h2v2h-2zm3 3h-2v2h2zm-6 0h-2v2h2zm3 3h-2v2h2zm-6 0h-2v2h2z",
    color: "#3776AB",
  },
  "Express": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m4 14h-8v-1h8v1m0-2.5h-8v-1h8v1",
    color: "#FFFFFF",
  },
  "AWS": {
    path: "M4.5 13.5h15v1.5h-15zm0-3h15v1.5h-15zm7.5-6l7.5 9H4.5z",
    color: "#FF9900",
  },
  "Google Cloud": {
    path: "M12 2L2 7l2.5 15L12 22l7.5-3.5L22 7zm-1 17.5l-5.5-2.5L5 9l6-3 6 3-2.5 8z",
    color: "#4285F4",
  },
  "GoDaddy": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1m0-2h-6v-1h6v1",
    color: "#00A4A6",
  },
  "Microsoft Azure": {
    path: "M12 2L2 18h6l4-8 4 8h6L12 2zm-2 14l-2 4h8l-2-4h-4z",
    color: "#0089D6",
  },
  "Docker": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m4 14h-8v-1h8v1m0-2h-8v-1h8v1m0-2h-8v-1h8v1m0-2h-8v-1h8v1",
    color: "#2496ED",
  },
  "Kubernetes": {
    path: "M12 2L2 7l2.5 15L12 22l7.5-3.5L22 7zm-1 17l-5.5-2.5L5 9l6-3 6 3-2.5 8z",
    color: "#326CE5",
  },
  "Jenkins": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 13h-6v-1h6v1m0-2h-6v-1h6v1",
    color: "#D33833",
  },
  "MySQL": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m4 14h-8v-1h8v1m0-2h-8v-1h8v1",
    color: "#4479A1",
  },
  "MongoDB": {
    path: "M12 2L2 12l3.5 1.5L12 6l6.5 7.5L22 12zM5 15l7 5 7-5v4l-7 5-7-5z",
    color: "#47A248",
  },
  "PostgreSQL": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1m0-2h-6v-1h6v1",
    color: "#4169E1",
  },
  "Redis": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1m0-2h-6v-1h6v1",
    color: "#DC382D",
  },
  "Automated": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1m0-2h-6v-1h6v1",
    color: "#61DAFB",
  },
  "Manual": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1",
    color: "#61DAFB",
  },
  "Performance Security": {
    path: "M12 2L2 7l2.5 15L12 22l7.5-3.5L22 7zm-1 17l-5.5-2.5L5 9l6-3 6 3-2.5 8z",
    color: "#61DAFB",
  },
  "Data Studio": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1m0-2h-6v-1h6v1",
    color: "#F9AB00",
  },
  "Power BI": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1",
    color: "#F2C811",
  },
  "Agents": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1",
    color: "#61DAFB",
  },
  "Chat Bots": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1m0-2h-6v-1h8v1",
    color: "#61DAFB",
  },
  "Photoshop": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1",
    color: "#31A8FF",
  },
  "InDesign": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1",
    color: "#FF3366",
  },
  "Corel DRAW": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1",
    color: "#00A651",
  },
  "Figma": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1m0-2h-6v-1h8v1m0-2h-8v-1h8v1",
    color: "#F24E1E",
  },
  "Sketch": {
    path: "M12 2L2 12l10 10 10-10zM5.5 12L12 5.5 18.5 12 12 18.5z",
    color: "#F7B500",
  },
  "Illustrator": {
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m3 14h-6v-1h6v1",
    color: "#FF9A00",
  },
};

function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  const icon = techIcons[name];
  if (!icon) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={icon.color}
      className="flex-shrink-0"
    >
      <path d={icon.path} />
    </svg>
  );
}

const techGroups = [
  {
    category: "FRONTEND",
    items: ["React.js", "React Native", "Next.js", "Angular", "Ionic"],
  },
  {
    category: "BACKEND",
    items: ["Node.js", "Python", "Express"],
  },
  {
    category: "CLOUD SERVICES",
    items: ["AWS", "Google Cloud", "GoDaddy", "Microsoft Azure"],
  },
  {
    category: "DEVOPS & CI/CD",
    items: ["Docker", "Kubernetes", "Jenkins", "DevOps & CI/CD"],
  },
  {
    category: "DATABASES",
    items: ["MySQL", "MongoDB", "PostgreSQL", "Redis"],
  },
  {
    category: "TESTING",
    items: ["Automated", "Manual", "Performance Security"],
  },
  {
    category: "VISUALIZATION",
    items: ["Data Studio", "Power BI"],
  },
  {
    category: "AI / ML",
    items: ["Agents", "Chat Bots"],
  },
  {
    category: "DESIGN TOOLS",
    items: ["Photoshop", "InDesign", "Corel DRAW", "Figma", "Sketch", "Illustrator"],
  },
];

const allTechs = [
  "React.js", "React Native", "Next.js", "Angular", "Ionic",
  "Node.js", "Python", "Express",
  "AWS", "Google Cloud", "GoDaddy", "Microsoft Azure",
  "Docker", "Kubernetes", "Jenkins", "DevOps & CI/CD",
  "MySQL", "MongoDB", "PostgreSQL", "Redis",
  "Automated Testing", "Manual Testing", "Performance Security",
  "Data Studio", "Power BI",
  "AI Agents", "Chat Bots",
  "Photoshop", "InDesign", "Corel DRAW", "Figma", "Sketch", "Illustrator",
];

export default function Technologies() {
  const duplicatedRow1 = [...allTechs, ...allTechs];
  const duplicatedRow2 = [...allTechs.slice().reverse(), ...allTechs.slice().reverse()];

  return (
    <section id="technologies" className="py-24 md:py-32 section-dark relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Our Technologies"
          subtitle="Leveraging cutting-edge tools and technologies for scalable, secure and innovative digital solutions."
          light
        />

        {/* Technology Groups */}
        <div className="space-y-6 mb-16">
          {techGroups.map((group) => (
            <ScrollReveal key={group.category} delay={0.05}>
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="text-xs font-semibold tracking-wider text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full min-w-[140px] text-center"
                  style={{ fontFamily: "Inter" }}
                >
                  {group.category}
                </span>
                {group.items.map((tech) => (
                  <motion.span
                    key={tech}
                    whileHover={{ y: -3, scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-blue-200/70 glass-dark rounded-lg hover:text-white hover:border-brand-500/30 transition-all duration-300 cursor-default"
                    style={{ fontFamily: "Inter" }}
                  >
                    <TechIcon name={tech} size={16} />
                    {tech}
                  </motion.span>
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Marquee Row 1 */}
        <div className="relative mb-6">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-navy to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-navy to-transparent z-10" />
          <div className="flex animate-marquee">
            {duplicatedRow1.map((tech, i) => (
              <motion.div
                key={`row1-${i}`}
                whileHover={{ y: -2, scale: 1.03 }}
                transition={{ duration: 0.2 }}
                className="flex-shrink-0 mx-2"
              >
                <div className="flex items-center gap-2 px-6 py-3 glass-dark rounded-xl text-sm text-blue-200/60 hover:text-white hover:border-brand-500/30 transition-all duration-300 whitespace-nowrap cursor-default"
                  style={{ fontFamily: "Inter" }}
                >
                  <TechIcon name={tech} size={14} />
                  {tech}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Marquee Row 2 - Reverse */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-navy to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-navy to-transparent z-10" />
          <div className="flex animate-marquee-reverse">
            {duplicatedRow2.map((tech, i) => (
              <motion.div
                key={`row2-${i}`}
                whileHover={{ y: -2, scale: 1.03 }}
                transition={{ duration: 0.2 }}
                className="flex-shrink-0 mx-2"
              >
                <div className="flex items-center gap-2 px-6 py-3 glass-dark rounded-xl text-sm text-blue-200/60 hover:text-white hover:border-brand-500/30 transition-all duration-300 whitespace-nowrap cursor-default"
                  style={{ fontFamily: "Inter" }}
                >
                  <TechIcon name={tech} size={14} />
                  {tech}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

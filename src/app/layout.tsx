import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akuveera Technologies Pvt Ltd | Premium IT Solutions",
  description:
    "Akuveera Technologies is a dynamic, research-driven company specializing in mobile app development, web development, AI/ML, cloud solutions, and enterprise software.",
  keywords: [
    "Akuveera Technologies",
    "IT solutions",
    "web development",
    "mobile app development",
    "AI ML",
    "cloud hosting",
    "DevOps",
    "cyber security",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}

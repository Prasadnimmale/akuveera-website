"use client";

import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import Services from "@/components/Services";
import About from "@/components/About";
import WhyPartner from "@/components/WhyPartner";
import Products from "@/components/Products";
import KeyProducts from "@/components/KeyProducts";
import Technologies from "@/components/Technologies";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <HeroCarousel />
      <Services />
      <About />
      <WhyPartner />
      <Products />
      <KeyProducts />
      <Technologies />
      <Contact />
      <Footer />
    </main>
  );
}

"use client";

import { useState } from "react";
import Preloader from "@/components/layout/Preloader";
import Navbar from "@/components/navigation/Navbar";
import Hero from "@/components/hero/Hero";
import About from "@/components/sections/About";
import Performance from "@/components/sections/Performance";
import Electronics from "@/components/sections/Electronics";
import RideModes from "@/components/sections/RideModes";
import Gallery from "@/components/sections/Gallery";
import Specifications from "@/components/sections/Specifications";
import TestimonialsFAQ from "@/components/sections/TestimonialsFAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <>
      <CustomCursor />
      <Preloader onComplete={() => setPreloaderDone(true)} />

      {preloaderDone && (
        <main className="bg-[#050505] min-h-screen">
          <Navbar />
          <Hero />
          <About />
          <Performance />
          <Electronics />
          <RideModes />
          <Gallery />
          <Specifications />
          <TestimonialsFAQ />
          <Contact />
          <Footer />
        </main>
      )}
    </>
  );
}

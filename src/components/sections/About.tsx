"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { bikeData } from "@/data/bikeData";

const stats = [
  { value: "130", unit: "PS", label: "Maximum Power" },
  { value: "80", unit: "NM", label: "Peak Torque" },
  { value: "765", unit: "CC", label: "Engine Capacity" },
  { value: "188", unit: "KG", label: "Wet Weight" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505]" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#F6B400]/[0.03] blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-3 mb-16"
        >
          <div className="w-8 h-[1px] bg-[#F6B400]" />
          <span className="text-[#F6B400] text-[10px] tracking-[0.4em] font-bold">THE MACHINE</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-bebas leading-[0.85] italic mb-8"
              style={{ fontSize: "clamp(56px, 7vw, 110px)" }}
            >
              <span className="text-white block">BORN ON</span>
              <span className="text-white block">THE</span>
              <span className="text-[#F6B400]">TRACK.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-[#A9A9A9] leading-relaxed mb-6 max-w-md"
            >
              The 2026 Triumph Street Triple RS 765 redefines what a naked sports bike can be. 
              With Moto2™-derived engine technology, a fully adjustable Öhlins and Showa suspension package, 
              and track-honed electronics, the RS is engineered to outperform expectations.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="text-[#A9A9A9] leading-relaxed max-w-md"
            >
              Precision engineering meets breathtaking design. Every curve, every component, 
              every gram serves a singular purpose: to give you the most exhilarating ride of your life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-3 mt-10"
            >
              <a
                href="#performance"
                onClick={(e) => { e.preventDefault(); document.querySelector("#performance")?.scrollIntoView({ behavior: "smooth" }); }}
                className="text-[11px] tracking-[0.3em] text-[#F6B400] font-bold hover:text-white transition-colors flex items-center gap-2 group"
              >
                DISCOVER PERFORMANCE
                <span className="group-hover:translate-x-1.5 transition-transform">→</span>
              </a>
            </motion.div>
          </div>

          {/* Right: Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative group p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-[#F6B400]/20 transition-all duration-500 overflow-hidden"
              >
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none">
                  <div className="absolute top-0 right-0 w-[1px] h-8 bg-gradient-to-b from-[#F6B400]/40 to-transparent" />
                  <div className="absolute top-0 right-0 h-[1px] w-8 bg-gradient-to-l from-[#F6B400]/40 to-transparent" />
                </div>

                <div className="flex items-baseline gap-1 mb-1">
                  <span className="font-bebas text-5xl text-white leading-none">{stat.value}</span>
                  <span className="text-[#F6B400] text-sm font-bold">{stat.unit}</span>
                </div>
                <p className="text-[#A9A9A9] text-xs tracking-[0.15em]">{stat.label}</p>

                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                  style={{ background: "radial-gradient(circle at 50% 100%, rgba(246,180,0,0.05) 0%, transparent 60%)" }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { FEATURE_CARDS } from "@/data";

export default function FeatureCards() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  return (
    <div className="w-full px-8 pb-24" ref={containerRef}>
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 lg:grid-cols-8 gap-4">
        
        {/* First feature card is slightly wider to show description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="col-span-1 md:col-span-2 glass-card p-6 flex flex-col justify-between group overflow-hidden relative min-h-[220px]"
        >
          <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-black/20 transition-colors duration-500" />
          <div className="absolute right-0 top-0 w-2/3 h-full z-0 opacity-40 group-hover:opacity-60 transition-opacity duration-500 group-hover:scale-105">
            <div className="w-full h-full bg-gradient-to-l from-transparent to-[#050505] absolute inset-0 z-10" />
          </div>
          
          <div className="relative z-20 h-full flex flex-col justify-between">
            <div>
              <div className="text-[#F6B400] text-[10px] font-bold tracking-[0.2em] mb-1">
                {FEATURE_CARDS[0].subtitle}
              </div>
              <h3 className="font-bebas text-2xl text-white mb-2">{FEATURE_CARDS[0].title}</h3>
            </div>
            <p className="text-[#A9A9A9] text-xs leading-relaxed max-w-[60%]">
              {FEATURE_CARDS[0].description}
            </p>
          </div>
        </motion.div>

        {/* Small Feature Cards */}
        {FEATURE_CARDS.slice(1).map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.3 + idx * 0.1 }}
            className="col-span-1 glass-card p-6 flex flex-col justify-end group overflow-hidden relative min-h-[220px]"
          >
            <div className="absolute inset-0 bg-black/60 z-10 group-hover:bg-black/30 transition-colors duration-500" />
            <div className="absolute inset-0 z-0 opacity-50 group-hover:opacity-80 transition-opacity duration-500 group-hover:scale-105" />
            <div className="relative z-20">
              <h3 className="font-bebas text-lg text-white group-hover:text-[#F6B400] transition-colors">
                {card.title}
              </h3>
            </div>
          </motion.div>
        ))}

        {/* Ride Modes Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="col-span-1 md:col-span-2 lg:col-span-2 glass-card p-6 flex flex-col justify-center relative overflow-hidden min-h-[220px]"
        >
          <div className="relative z-20">
            <h3 className="font-bebas text-2xl text-white mb-6">RIDE MODES</h3>
            <div className="flex items-center gap-6">
              {["ROAD", "RAIN", "SPORT"].map((mode, idx) => (
                <div key={idx} className="flex flex-col gap-2 items-center">
                  <span className={`text-xs font-bold tracking-[0.2em] transition-colors ${mode === "SPORT" ? "text-[#F6B400]" : "text-[#A9A9A9]"}`}>
                    {mode}
                  </span>
                  {mode === "SPORT" && (
                    <motion.div layoutId="activeMode" className="w-full h-[2px] bg-[#F6B400]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

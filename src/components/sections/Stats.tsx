"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";
import { BIKE_STATS } from "@/data";

export default function Stats() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="w-full px-8 pb-20 relative z-30 -mt-20 md:mt-0" ref={containerRef}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="glass-card max-w-5xl mx-auto p-8 relative group overflow-hidden"
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F6B400]/0 via-[#F6B400]/5 to-[#F6B400]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-4 relative z-10">
          {BIKE_STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
              className="flex flex-col items-center justify-center text-center group/stat"
            >
              <div className="mb-4 text-[#A9A9A9] group-hover/stat:text-[#F6B400] transition-colors duration-300">
                <stat.icon size={24} strokeWidth={1.5} />
              </div>
              <div className="font-bebas text-4xl md:text-5xl text-white mb-2 flex items-baseline">
                {mounted ? (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    delay={0.5}
                    useEasing
                    separator=","
                  />
                ) : (
                  "0"
                )}
                <span className="text-xl md:text-2xl text-[#F6B400] ml-1">{stat.suffix}</span>
              </div>
              <div className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-[#A9A9A9]">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

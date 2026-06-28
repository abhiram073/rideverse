"use client";

import { motion } from "framer-motion";

const NUMBERS = ["01", "02", "03", "04", "05"];

export default function ScrollIndicator() {
  return (
    <div className="hidden xl:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-12 z-40 pointer-events-none mix-blend-difference">
      <div className="flex flex-col gap-6">
        {NUMBERS.map((num, idx) => (
          <div key={idx} className="relative flex items-center justify-center group">
            <span className={`font-bebas text-sm ${idx === 0 ? "text-[#F6B400]" : "text-white/30"}`}>
              {num}
            </span>
            {idx === 0 && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute -bottom-2 w-4 h-[2px] bg-[#F6B400]"
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-4 mt-12">
        <span className="text-[10px] font-bold tracking-[0.3em] text-white/50" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
          SCROLL
        </span>
        <div className="w-[2px] h-16 bg-white/10 relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/2 bg-[#F6B400] absolute top-0"
          />
        </div>
        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center mt-2">
          <div className="w-2 h-2 rounded-full bg-[#F6B400]" />
        </div>
      </div>
    </div>
  );
}

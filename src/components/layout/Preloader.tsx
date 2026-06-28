"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 800);
        }, 400);
      },
    });

    // Animate progress counter
    const obj = { val: 0 };
    tl.to(obj, {
      val: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(obj.val)),
    });
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-[#050505] flex flex-col items-center justify-center"
        >
          {/* Noise texture overlay */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
              backgroundRepeat: "repeat",
              backgroundSize: "128px 128px",
            }}
          />

          <div className="relative flex flex-col items-center gap-12">
            {/* Triumph Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <div className="relative">
                <span className="font-bebas text-6xl md:text-8xl text-white tracking-[0.15em]">
                  TRIUMPH
                </span>
                <div className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F6B400] to-transparent" />
              </div>
              <span className="text-[#A9A9A9] text-xs tracking-[0.4em] mt-3">MOTORCYCLES</span>
            </motion.div>

            {/* Progress */}
            <div className="flex flex-col items-center gap-4 w-72">
              {/* Loading bar track */}
              <div className="w-full h-[1px] bg-white/10 relative overflow-hidden rounded-full">
                <motion.div
                  className="absolute left-0 top-0 h-full bg-[#F6B400] rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.05 }}
                />
                {/* Glow */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 h-3 w-6 bg-[#F6B400] rounded-full blur-sm"
                  style={{ left: `calc(${progress}% - 12px)` }}
                />
              </div>

              {/* Counter */}
              <div className="flex items-baseline gap-1">
                <span className="font-bebas text-[80px] leading-none text-white tabular-nums">
                  {String(progress).padStart(2, "0")}
                </span>
                <span className="text-[#F6B400] text-2xl font-light">%</span>
              </div>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-[#A9A9A9]/60 text-xs tracking-[0.3em] uppercase"
            >
              Loading Experience
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

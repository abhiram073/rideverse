"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { bikeData } from "@/data/bikeData";

const modeDetails = [
  {
    name: "Rain",
    rpm: "100 PS",
    desc: "Maximum safety for unpredictable conditions. Power reduced to 100 PS, ABS and Traction Control at maximum sensitivity. Ride with confidence regardless of the weather.",
    color: "#6EA8FE",
    bg: "rgba(110,168,254,0.04)",
  },
  {
    name: "Road",
    rpm: "130 PS",
    desc: "Full 130 PS power with intelligent ABS and Traction Control calibrated for everyday road riding. The perfect balance of performance and real-world usability.",
    color: "#ffffff",
    bg: "rgba(255,255,255,0.03)",
  },
  {
    name: "Sport",
    rpm: "130 PS",
    desc: "Sharper throttle response, reduced Traction Control intervention for a more engaging experience. Designed for spirited backroad riding and enthusiast enjoyment.",
    color: "#F6B400",
    bg: "rgba(246,180,0,0.04)",
  },
  {
    name: "Track",
    rpm: "130 PS",
    desc: "Track-optimised throttle mapping, minimal TC, and ABS calibrated for the circuit. Switch off safety nets and experience the raw RS. No limits. No compromise.",
    color: "#FF4444",
    bg: "rgba(255,68,68,0.04)",
  },
];

export default function RideModes() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(1);

  return (
    <section id="ride-modes" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#060606] to-[#050505]" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-[1px] bg-[#F6B400]" />
            <span className="text-[#F6B400] text-[10px] tracking-[0.4em] font-bold">RIDING MODES</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-bebas italic leading-[0.85]"
            style={{ fontSize: "clamp(56px, 8vw, 130px)" }}
          >
            <span className="text-white">MASTER EVERY</span>
            <br />
            <span className="text-[#F6B400]">CONDITION.</span>
          </motion.h2>
        </div>

        {/* Mode selector + detail */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Mode tabs */}
          <div className="flex flex-col gap-3">
            {modeDetails.map((mode, i) => (
              <motion.button
                key={mode.name}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
                onClick={() => setActive(i)}
                className={`group flex items-center justify-between p-5 rounded-xl border transition-all duration-400 text-left ${
                  active === i
                    ? "border-white/[0.12] bg-white/[0.04]"
                    : "border-white/[0.04] bg-transparent hover:bg-white/[0.02] hover:border-white/[0.08]"
                }`}
                style={{ borderColor: active === i ? mode.color + "30" : undefined }}
              >
                <div className="flex items-center gap-4">
                  {/* Mode indicator */}
                  <div
                    className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: active === i ? mode.color : "rgba(255,255,255,0.2)",
                      boxShadow: active === i ? `0 0 12px ${mode.color}60` : "none",
                    }}
                  />
                  <span
                    className="font-bebas text-2xl tracking-wider transition-colors duration-300"
                    style={{ color: active === i ? mode.color : "rgba(255,255,255,0.5)" }}
                  >
                    {mode.name.toUpperCase()}
                  </span>
                </div>
                <span className="text-[10px] tracking-[0.2em] font-bold text-[#A9A9A9]">{mode.rpm}</span>
              </motion.button>
            ))}
          </div>

          {/* Detail panel */}
          <div className="relative h-72 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex flex-col justify-center p-8 rounded-2xl border"
                style={{
                  background: modeDetails[active].bg,
                  borderColor: modeDetails[active].color + "20",
                }}
              >
                {/* Mode glow */}
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 80% 20%, ${modeDetails[active].color}08, transparent 60%)`,
                  }}
                />

                <p
                  className="font-bebas text-[80px] leading-none italic mb-4"
                  style={{ color: modeDetails[active].color + "15" }}
                >
                  {modeDetails[active].name.toUpperCase()}
                </p>

                <div className="relative z-10">
                  <p
                    className="font-bebas text-3xl mb-4 tracking-wider"
                    style={{ color: modeDetails[active].color }}
                  >
                    {modeDetails[active].name.toUpperCase()} MODE
                  </p>
                  <p className="text-[#A9A9A9] text-sm leading-relaxed max-w-md">
                    {modeDetails[active].desc}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Rider mode note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-10 flex items-center gap-3 text-[#A9A9A9] text-xs"
        >
          <div className="w-1 h-1 rounded-full bg-[#F6B400]" />
          <span>A 5th <strong className="text-white">Rider mode</strong> allows fully customisable settings unique to your preference.</span>
        </motion.div>
      </div>
    </section>
  );
}

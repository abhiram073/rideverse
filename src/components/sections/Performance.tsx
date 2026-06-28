"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";
import { bikeData } from "@/data/bikeData";
import { Zap, Activity, Gauge, Wind } from "lucide-react";

const perfCards = [
  {
    icon: Zap,
    value: bikeData.engine.power.ps,
    unit: "PS",
    label: "Maximum Power",
    sub: `@ ${bikeData.engine.power.rpm.toLocaleString()} RPM`,
    color: "#F6B400",
    desc: "Moto2™-derived engine technology delivers class-leading power output in an unforgettable straight-three character.",
  },
  {
    icon: Activity,
    value: bikeData.engine.torque.nm,
    unit: "NM",
    label: "Peak Torque",
    sub: `@ ${bikeData.engine.torque.rpm.toLocaleString()} RPM`,
    color: "#ffffff",
    desc: "Broad, usable torque across the rev range means effortless overtaking and relentless acceleration.",
  },
  {
    icon: Gauge,
    value: bikeData.engine.capacity,
    unit: "",
    label: "Engine Capacity",
    sub: "Triple Cylinder",
    color: "#F6B400",
    isString: true,
    desc: "The inline triple-cylinder architecture delivers unique acoustics and a distinctive power character unlike any other.",
  },
  {
    icon: Wind,
    value: bikeData.engine.weight.wet,
    unit: "KG",
    label: "Wet Weight",
    sub: "Agile by Design",
    color: "#ffffff",
    desc: "Lightweight chassis and powertrain engineering keeps the RS poised and precise through every corner.",
  },
];

function PerfCard({ card, i, inView }: { card: typeof perfCards[0]; i: number; inView: boolean }) {
  const Icon = card.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative p-7 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-[#F6B400]/20 hover:bg-white/[0.04] transition-all duration-500 overflow-hidden cursor-default"
    >
      {/* Top corner line */}
      <div className="absolute top-0 left-0 w-14 h-14 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[1px] h-10 bg-gradient-to-b from-[#F6B400]/50 to-transparent" />
        <div className="absolute top-0 left-0 h-[1px] w-10 bg-gradient-to-r from-[#F6B400]/50 to-transparent" />
      </div>

      {/* Icon */}
      <div className="mb-6 w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center group-hover:border-[#F6B400]/30 transition-all duration-300">
        <Icon size={18} style={{ color: card.color }} />
      </div>

      {/* Value */}
      <div className="flex items-baseline gap-1 mb-1">
        {card.isString ? (
          <span className="font-bebas text-5xl text-white leading-none">{card.value}</span>
        ) : (
          <span className="font-bebas text-5xl text-white leading-none">
            {inView ? <CountUp end={Number(card.value)} duration={2} delay={i * 0.15} /> : 0}
          </span>
        )}
        {card.unit && <span className="font-bold text-sm" style={{ color: card.color }}>{card.unit}</span>}
      </div>

      <p className="text-white font-semibold text-sm mb-1">{card.label}</p>
      <p className="text-[#A9A9A9] text-xs mb-4">{card.sub}</p>
      <p className="text-[#A9A9A9]/70 text-xs leading-relaxed border-t border-white/[0.04] pt-4">{card.desc}</p>

      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 120%, rgba(246,180,0,0.06) 0%, transparent 60%)" }} />
    </motion.div>
  );
}

export default function Performance() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="performance" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#060606] to-[#050505]" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#F6B400]/[0.025] blur-[160px] pointer-events-none" />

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
            <span className="text-[#F6B400] text-[10px] tracking-[0.4em] font-bold">PERFORMANCE</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-bebas italic leading-[0.85]"
            style={{ fontSize: "clamp(56px, 8vw, 130px)" }}
          >
            <span className="text-white">UNRIVALLED</span>
            <br />
            <span className="text-[#F6B400]">POWER.</span>
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {perfCards.map((card, i) => (
            <PerfCard key={card.label} card={card} i={i} inView={isInView} />
          ))}
        </div>

        {/* Engine type strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 p-6 rounded-2xl border border-white/[0.06] bg-white/[0.015] flex flex-wrap gap-8 items-center justify-between"
        >
          <div>
            <p className="text-[#A9A9A9] text-xs tracking-[0.2em] mb-1">ENGINE TYPE</p>
            <p className="text-white font-semibold text-sm">{bikeData.engine.type}</p>
          </div>
          <div className="h-8 w-[1px] bg-white/10 hidden md:block" />
          <div>
            <p className="text-[#A9A9A9] text-xs tracking-[0.2em] mb-1">FUEL CAPACITY</p>
            <p className="text-white font-semibold text-sm">{bikeData.engine.fuelCapacity}</p>
          </div>
          <div className="h-8 w-[1px] bg-white/10 hidden md:block" />
          <div>
            <p className="text-[#A9A9A9] text-xs tracking-[0.2em] mb-1">SEAT HEIGHT</p>
            <p className="text-white font-semibold text-sm">{bikeData.engine.seatHeight}</p>
          </div>
          <div className="h-8 w-[1px] bg-white/10 hidden md:block" />
          <div>
            <p className="text-[#A9A9A9] text-xs tracking-[0.2em] mb-1">QUICK SHIFTER</p>
            <p className="text-white font-semibold text-sm">{bikeData.quickShifter}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

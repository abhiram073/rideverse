"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { bikeData } from "@/data/bikeData";
import { Monitor, Bluetooth, Cpu, Shield, RotateCcw, Layers } from "lucide-react";

const techFeatures = [
  {
    icon: Monitor,
    title: "5\" TFT Display",
    subtitle: "Full Color · Angle Adjustable",
    desc: "A vivid, configurable 5-inch TFT display puts all critical riding data right in front of you. Includes a lap timer and My Triumph Connectivity system.",
    span: 2,
  },
  {
    icon: Cpu,
    title: "IMU Technology",
    subtitle: "6-Axis Inertial Measurement",
    desc: "The 6-axis IMU continuously reads lean angle, pitch, and yaw to enable intelligent, cornering-aware safety systems.",
    span: 1,
  },
  {
    icon: Shield,
    title: "Cornering ABS",
    subtitle: "IMU-Informed Braking",
    desc: "Brembo hardware combined with IMU sensing provides confidence-inspiring stopping power at any lean angle.",
    span: 1,
  },
  {
    icon: RotateCcw,
    title: "Traction Control",
    subtitle: "Cornering TC + FWL",
    desc: "Slip Assist Clutch, Cornering TC, and Front Wheel Lift Control combine to keep power predictable and safe.",
    span: 1,
  },
  {
    icon: Bluetooth,
    title: "Connectivity",
    subtitle: "My Triumph App",
    desc: "Bluetooth integration links to the My Triumph App — GoPro control, music, phone calls, and turn-by-turn navigation.",
    span: 1,
  },
  {
    icon: Layers,
    title: "Ride By Wire",
    subtitle: "Electronic Throttle Control",
    desc: "Fully electronic throttle delivers smooth, precise power delivery in every ride mode — from Rain to Track.",
    span: 2,
  },
];

export default function Electronics() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="electronics" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#070707] to-[#050505]" />
      <div className="absolute right-0 top-0 w-[500px] h-[500px] rounded-full bg-[#F6B400]/[0.03] blur-[140px] pointer-events-none" />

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
            <span className="text-[#F6B400] text-[10px] tracking-[0.4em] font-bold">ELECTRONICS & TECHNOLOGY</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-bebas italic leading-[0.85] max-w-3xl"
            style={{ fontSize: "clamp(56px, 8vw, 130px)" }}
          >
            <span className="text-white">SMARTER THAN</span>
            <br />
            <span className="text-[#F6B400]">EVER.</span>
          </motion.h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {techFeatures.map((feat, i) => {
            const Icon = feat.icon;
            const colSpan = feat.span === 2 ? "xl:col-span-2" : "xl:col-span-1";

            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative p-7 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-[#F6B400]/20 transition-all duration-500 overflow-hidden ${colSpan}`}
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-[#F6B400]/30 transition-all duration-500" />

                {/* Icon */}
                <div className="mb-5 w-10 h-10 rounded-xl border border-white/[0.08] flex items-center justify-center bg-white/[0.03] group-hover:border-[#F6B400]/30 group-hover:bg-[#F6B400]/[0.05] transition-all duration-300">
                  <Icon size={18} className="text-[#F6B400] group-hover:scale-110 transition-transform duration-300" />
                </div>

                <h3 className="text-white font-bold text-base mb-1">{feat.title}</h3>
                <p className="text-[#F6B400] text-[10px] tracking-[0.2em] font-bold mb-3">{feat.subtitle}</p>
                <p className="text-[#A9A9A9] text-sm leading-relaxed">{feat.desc}</p>

                {/* Hover glow */}
                <div className="absolute bottom-0 left-0 right-0 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(246,180,0,0.04), transparent)" }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { bikeData } from "@/data/bikeData";

const specGroups = [
  {
    title: "Engine",
    specs: [
      { label: "Engine Type", value: bikeData.engine.type },
      { label: "Capacity", value: bikeData.engine.capacity },
      { label: "Max Power", value: `${bikeData.engine.power.ps} PS (${bikeData.engine.power.hp} HP / ${bikeData.engine.power.kw} kW) @ ${bikeData.engine.power.rpm.toLocaleString()} rpm` },
      { label: "Max Torque", value: `${bikeData.engine.torque.nm} Nm @ ${bikeData.engine.torque.rpm.toLocaleString()} rpm` },
      { label: "Fuel Tank", value: bikeData.engine.fuelCapacity },
    ],
  },
  {
    title: "Chassis",
    specs: [
      { label: "Wet Weight", value: `${bikeData.engine.weight.wet} ${bikeData.engine.weight.unit}` },
      { label: "Seat Height", value: bikeData.engine.seatHeight },
      { label: "Front Suspension", value: bikeData.suspension.front },
      { label: "Rear Suspension", value: bikeData.suspension.rear },
      { label: "Quick Shifter", value: bikeData.quickShifter },
    ],
  },
  {
    title: "Brakes",
    specs: [
      { label: "Front Brakes", value: bikeData.brakes.front },
      { label: "Rear Brakes", value: bikeData.brakes.rear },
    ],
  },
  {
    title: "Electronics",
    specs: bikeData.electronics.features.map((f) => ({ label: f, value: "✓" })),
  },
  {
    title: "Technology",
    specs: [
      { label: "Display", value: bikeData.electronics.display },
      { label: "Riding Modes", value: bikeData.rideModes.map((m) => m.name).join(", ") + " + Rider" },
    ],
  },
];

export default function Specifications() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="specifications" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505]" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#F6B400]/[0.02] blur-[200px] pointer-events-none" />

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
            <span className="text-[#F6B400] text-[10px] tracking-[0.4em] font-bold">TECHNICAL SPECIFICATIONS</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-bebas italic leading-[0.85]"
            style={{ fontSize: "clamp(56px, 8vw, 130px)" }}
          >
            <span className="text-white">THE</span>
            <br />
            <span className="text-[#F6B400]">DETAILS.</span>
          </motion.h2>
        </div>

        {/* Spec Groups */}
        <div className="grid lg:grid-cols-2 gap-6">
          {specGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: gi * 0.1 }}
              className="rounded-2xl border border-white/[0.06] bg-white/[0.015] overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-white/[0.06] bg-white/[0.01]">
                <h3 className="font-bebas text-xl tracking-wider text-[#F6B400]">{group.title}</h3>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {group.specs.map((spec, si) => (
                  <motion.div
                    key={spec.label}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: gi * 0.1 + si * 0.05 + 0.2 }}
                    className="flex justify-between items-start gap-4 px-6 py-3.5 group hover:bg-white/[0.015] transition-colors"
                  >
                    <span className="text-[#A9A9A9] text-xs shrink-0 w-40 leading-relaxed">{spec.label}</span>
                    <span className={`text-sm text-right leading-relaxed ${spec.value === "✓" ? "text-[#F6B400]" : "text-white"}`}>
                      {spec.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Color swatches */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-6 rounded-2xl border border-white/[0.06] bg-white/[0.015] p-6"
        >
          <h3 className="font-bebas text-xl tracking-wider text-[#F6B400] mb-5">AVAILABLE COLOURS</h3>
          <div className="flex flex-wrap gap-6">
            {bikeData.colors.map((color) => (
              <div key={color.name} className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full border-2 border-white/20 shadow-lg"
                  style={{ backgroundColor: color.hex }}
                />
                <span className="text-white text-sm">{color.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Price */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-6 rounded-2xl border border-[#F6B400]/20 bg-[#F6B400]/[0.03] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <p className="text-[#A9A9A9] text-xs tracking-[0.3em] mb-2">STARTING FROM</p>
            <p className="font-bebas text-5xl text-[#F6B400]">{bikeData.price}</p>
            <p className="text-[#A9A9A9] text-xs mt-2">{bikeData.priceNote}</p>
          </div>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
            className="bg-[#F6B400] text-black px-8 py-4 text-xs font-bold tracking-[0.2em] rounded-full hover:bg-white transition-colors duration-300 whitespace-nowrap"
          >
            REQUEST A QUOTE →
          </a>
        </motion.div>
      </div>
    </section>
  );
}

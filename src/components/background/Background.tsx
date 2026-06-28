"use client";

import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#050505]">
      {/* Noise Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Cinematic Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-80" />

      {/* Diagonal Light Streak */}
      <motion.div 
        initial={{ opacity: 0, x: -100, y: -100 }}
        animate={{ opacity: 0.15, x: 0, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-[-20%] right-[10%] w-[800px] h-[100px] bg-white/20 blur-[80px] -rotate-45"
      />

      {/* Another faint yellow streak */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.08 }}
        transition={{ duration: 3, delay: 1 }}
        className="absolute bottom-[-10%] left-[20%] w-[600px] h-[80px] bg-[#F6B400] blur-[100px] rotate-12"
      />

      {/* Base Gradient Overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />
    </div>
  );
}

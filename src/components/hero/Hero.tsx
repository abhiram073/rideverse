"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { Play, ChevronDown } from "lucide-react";
import { bikeData } from "@/data/bikeData";

// Particle component
function Particle({ x, y, size, delay }: { x: number; y: number; size: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-[#F6B400]/30 pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
      animate={{
        y: [0, -80, 0],
        x: [0, (Math.random() - 0.5) * 30, 0],
        opacity: [0, 0.6, 0],
      }}
      transition={{
        duration: 4 + Math.random() * 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bikeRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const fogRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const bikeScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const bikeOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0.5, 0.8], [1, 0]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const nx = (clientX / innerWidth - 0.5) * 2;
    const ny = (clientY / innerHeight - 0.5) * 2;
    setMousePos({ x: nx, y: ny });

    if (bikeRef.current) {
      gsap.to(bikeRef.current, {
        x: nx * 25,
        y: ny * 15,
        rotateY: nx * 4,
        rotateX: -ny * 3,
        duration: 1.8,
        ease: "power3.out",
      });
    }
    if (shadowRef.current) {
      gsap.to(shadowRef.current, {
        x: nx * 40,
        scaleX: 1 + Math.abs(nx) * 0.2,
        duration: 1.8,
        ease: "power3.out",
      });
    }
    if (fogRef.current) {
      gsap.to(fogRef.current, {
        x: nx * 10,
        y: ny * 8,
        duration: 3,
        ease: "power2.out",
      });
    }
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  // Particles
  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    x: 40 + Math.random() * 55,
    y: 20 + Math.random() * 60,
    size: 1 + Math.random() * 3,
    delay: i * 0.3,
  }));

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full h-[100svh] min-h-[700px] flex items-center overflow-hidden"
    >
      {/* ── Background ── */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#050505] via-[#0a0a0a] to-[#050505]" />

        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "128px",
          }}
        />

        {/* Far ambient glow (left) */}
        <div className="absolute left-[-10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#F6B400]/[0.03] blur-[140px]" />

        {/* Main spotlight (right) */}
        <div className="absolute right-[10%] top-1/2 -translate-y-[55%] w-[900px] h-[900px] rounded-full bg-[#F6B400]/[0.07] blur-[160px]" />

        {/* Secondary blue-ish accent */}
        <div className="absolute right-[30%] top-0 w-[400px] h-[600px] rounded-full bg-white/[0.015] blur-[120px]" />

        {/* Floor gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] to-transparent" />

        {/* Giant watermark text */}
        <div
          className="absolute right-[-2%] top-1/2 -translate-y-1/2 font-bebas leading-none select-none pointer-events-none"
          style={{
            fontSize: "clamp(120px, 22vw, 340px)",
            color: "rgba(255,255,255,0.022)",
            transform: `translate(${mousePos.x * -8}px, ${mousePos.y * -5}px)`,
            transition: "transform 2s ease",
          }}
        >
          RS
        </div>
      </motion.div>

      {/* ── Particles ── */}
      {particles.map((p) => (
        <Particle key={p.id} {...p} />
      ))}

      {/* ── Light Streak ── */}
      <motion.div
        className="absolute top-0 right-[35%] w-[1px] h-full bg-gradient-to-b from-transparent via-[#F6B400]/20 to-transparent pointer-events-none"
        animate={{ opacity: [0, 0.5, 0], scaleY: [0.5, 1, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute top-0 right-[60%] w-[1px] h-full bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none"
        animate={{ opacity: [0, 0.3, 0], scaleY: [0.3, 1, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
      />

      {/* ── Main Content ── */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col lg:flex-row items-center h-full pt-20">

        {/* Left: Text */}
        <motion.div
          style={{ y: textY, opacity: heroOpacity }}
          className="relative z-20 w-full lg:w-[45%] flex flex-col justify-center shrink-0"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-6 h-[1px] bg-[#F6B400]" />
            <span className="text-[#F6B400] text-[10px] font-bold tracking-[0.4em]">TRIUMPH MOTORCYCLES</span>
          </motion.div>

          {/* Main heading */}
          <motion.div
            initial={{ opacity: 0, x: -60, filter: "blur(12px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 2.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-bebas leading-[0.82] mb-6 italic tracking-tight"
          >
            <div style={{ fontSize: "clamp(72px, 10vw, 160px)" }} className="text-white">STREET</div>
            <div style={{ fontSize: "clamp(72px, 10vw, 160px)" }} className="text-white">TRIPLE</div>
            <div className="flex items-baseline gap-3">
              <span
                style={{ fontSize: "clamp(72px, 10vw, 160px)", WebkitTextStroke: "1px rgba(255,255,255,0.4)", color: "transparent" }}
              >RS</span>
              <span style={{ fontSize: "clamp(72px, 10vw, 160px)" }} className="text-[#F6B400]">765</span>
            </div>
          </motion.div>

          {/* Tagline & description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.0 }}
            className="mb-8 max-w-sm"
          >
            <p className="text-white/80 text-sm md:text-base font-light leading-relaxed">
              {bikeData.description}
            </p>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.2 }}
            className="flex items-center gap-6 mb-10 border-l-2 border-[#F6B400]/40 pl-4"
          >
            {[
              { val: "130", unit: "PS", label: "Power" },
              { val: "80", unit: "NM", label: "Torque" },
              { val: "765", unit: "CC", label: "Engine" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col">
                <div className="flex items-baseline gap-1">
                  <span className="font-bebas text-3xl text-white leading-none">{s.val}</span>
                  <span className="text-[#F6B400] text-xs font-bold">{s.unit}</span>
                </div>
                <span className="text-[#A9A9A9] text-[10px] tracking-[0.2em]">{s.label}</span>
              </div>
            ))}
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 3.4 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#specifications"
              onClick={(e) => { e.preventDefault(); document.querySelector("#specifications")?.scrollIntoView({ behavior: "smooth" }); }}
              className="group bg-[#F6B400] text-black px-7 py-3.5 text-[11px] font-bold tracking-[0.2em] rounded-full hover:bg-white transition-all duration-300 flex items-center gap-2 shadow-[0_0_30px_rgba(246,180,0,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              EXPLORE THE BIKE
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a
              href="#gallery"
              onClick={(e) => { e.preventDefault(); document.querySelector("#gallery")?.scrollIntoView({ behavior: "smooth" }); }}
              className="border border-white/20 text-white px-7 py-3.5 text-[11px] font-bold tracking-[0.2em] rounded-full hover:border-[#F6B400]/60 hover:text-[#F6B400] transition-all duration-300 flex items-center gap-2.5 backdrop-blur-sm"
            >
              <div className="w-5 h-5 rounded-full border border-current flex items-center justify-center">
                <Play size={8} className="ml-[2px]" />
              </div>
              WATCH FILM
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Motorcycle */}
        <div className="absolute right-0 top-0 bottom-0 w-[75%] lg:w-[70%] pointer-events-none flex items-center" style={{ height: "100%" }}>
          <motion.div
            ref={bikeRef}
            initial={{ opacity: 0, x: 120, filter: "blur(20px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.6, delay: 2.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ scale: bikeScale, opacity: bikeOpacity, width: "100%", height: "75vh", minHeight: "500px", position: "relative" }}
            aria-hidden="true"
          >
            {/* Volumetric fog layer under bike */}
            <div
              ref={fogRef}
              className="absolute bottom-[18%] left-[10%] right-0 h-[30%] pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at center, rgba(246,180,0,0.04) 0%, rgba(255,255,255,0.02) 40%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />

            {/* Floating bike */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full relative"
            >
              <Image
                src="/hero-bike.png"
                alt="2026 Triumph Street Triple RS 765 - Cosmic Yellow"
                fill
                priority
                quality={95}
                className="object-contain object-right"
                sizes="(max-width: 768px) 90vw, 70vw"
                style={{ filter: "drop-shadow(0 40px 80px rgba(0,0,0,0.8)) drop-shadow(0 0 60px rgba(246,180,0,0.12))" }}
              />
            </motion.div>

            {/* Floor reflection */}
            <motion.div
              animate={{ scaleY: [0.9, 1.0, 0.9], opacity: [0.12, 0.18, 0.12] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[14%] left-[15%] right-[5%] h-[28%]"
              style={{
                backgroundImage: "url('/hero-bike.png')",
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right center",
                transform: "scaleY(-1)",
                filter: "blur(8px) brightness(0.15)",
                maskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 0%, transparent 100%)",
              }}
            />

            {/* Shadow on floor */}
            <div
              ref={shadowRef}
              className="absolute bottom-[14%] left-[20%] right-[5%] h-[4%] pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at center, rgba(0,0,0,0.7) 0%, transparent 70%)",
                filter: "blur(20px)",
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[#A9A9A9]/60 text-[9px] tracking-[0.4em]">SCROLL</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown size={16} className="text-[#F6B400]/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

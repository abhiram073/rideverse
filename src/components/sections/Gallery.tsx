"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Gallery items using the bike image in different creative ways via CSS
const galleryItems = [
  { id: 1, title: "Cosmic Yellow", sub: "Studio" },
  { id: 2, title: "Dynamic Lines", sub: "Detail" },
  { id: 3, title: "Track Ready", sub: "Action" },
  { id: 4, title: "The Engine", sub: "Detail" },
  { id: 5, title: "Rear View", sub: "Design" },
  { id: 6, title: "Front Aggression", sub: "Design" },
];

const filters = [
  "radial-gradient(ellipse at center, rgba(246,180,0,0.1) 0%, transparent 70%), drop-shadow(0 40px 80px rgba(246,180,0,0.3))",
  "drop-shadow(0 40px 80px rgba(255,255,255,0.15))",
  "drop-shadow(0 40px 80px rgba(255,0,0,0.25)) brightness(0.85) contrast(1.1)",
  "brightness(0.4) contrast(1.5) drop-shadow(0 0 30px rgba(246,180,0,0.5))",
  "sepia(0.3) drop-shadow(0 40px 60px rgba(0,0,0,0.8))",
  "brightness(1.1) saturate(1.2) drop-shadow(0 40px 80px rgba(246,180,0,0.2))",
];

const bgColors = [
  "from-[#1a1000] to-[#050505]",
  "from-[#0d0d0d] to-[#050505]",
  "from-[#160000] to-[#050505]",
  "from-[#0a0800] to-[#050505]",
  "from-[#0a0a14] to-[#050505]",
  "from-[#0d0800] to-[#050505]",
];

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [lightbox, setLightbox] = useState<number | null>(null);

  const prev = useCallback(() => {
    setLightbox((l) => (l === null ? null : (l - 1 + galleryItems.length) % galleryItems.length));
  }, []);

  const next = useCallback(() => {
    setLightbox((l) => (l === null ? null : (l + 1) % galleryItems.length));
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);

  return (
    <section id="gallery" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#050505]" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-[1px] bg-[#F6B400]" />
            <span className="text-[#F6B400] text-[10px] tracking-[0.4em] font-bold">GALLERY</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-bebas italic leading-[0.85]"
            style={{ fontSize: "clamp(56px, 8vw, 130px)" }}
          >
            <span className="text-white">EVERY ANGLE.</span>
            <br />
            <span className="text-[#F6B400]">EVERY DETAIL.</span>
          </motion.h2>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setLightbox(i)}
              className={`group relative cursor-pointer rounded-2xl overflow-hidden border border-white/[0.06] hover:border-[#F6B400]/30 transition-all duration-500 ${
                i === 0 || i === 5 ? "md:col-span-2" : ""
              }`}
              style={{ aspectRatio: i === 0 || i === 5 ? "2/1" : "1/1" }}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-b ${bgColors[i]}`} />

              {/* Bike image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-4/5 h-4/5 group-hover:scale-105 transition-transform duration-700">
                  <Image
                    src="/hero-bike.png"
                    alt={item.title}
                    fill
                    sizes="(max-width:768px) 50vw, 33vw"
                    className="object-contain"
                    style={{ filter: filters[i] }}
                  />
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                <p className="text-[10px] text-[#F6B400] tracking-[0.3em] mb-1">{item.sub}</p>
                <p className="text-white font-bold text-sm">{item.title}</p>
              </div>

              {/* Expand icon */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M1 9L9 1M9 1H5M9 1V5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-xl flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            {/* Close */}
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#F6B400] hover:text-[#F6B400] transition-colors z-10"
            >
              <X size={18} />
            </button>

            {/* Prev/Next */}
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-6 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#F6B400] hover:text-[#F6B400] transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-6 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#F6B400] hover:text-[#F6B400] transition-colors"
            >
              <ChevronRight size={20} />
            </button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={lightbox}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative w-[80vw] h-[80vh] flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${bgColors[lightbox]}`} />
                <div className="relative w-3/4 h-3/4">
                  <Image
                    src="/hero-bike.png"
                    alt={galleryItems[lightbox].title}
                    fill
                    className="object-contain"
                    style={{ filter: filters[lightbox] }}
                    sizes="80vw"
                  />
                </div>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
                  <p className="text-[#F6B400] text-[10px] tracking-[0.3em] mb-1">{galleryItems[lightbox].sub}</p>
                  <p className="text-white font-bold">{galleryItems[lightbox].title}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {galleryItems.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    i === lightbox ? "w-6 bg-[#F6B400]" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

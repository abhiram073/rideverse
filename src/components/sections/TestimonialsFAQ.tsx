"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const testimonials = [
  {
    quote: "The Street Triple RS is in a class of its own. The power delivery is savage yet incredibly linear. Coming from a Ducati background, I was skeptical — now I'm a convert.",
    name: "James Whitmore",
    role: "Track Rider · 10 Years",
    rating: 5,
  },
  {
    quote: "Track days feel like a completely different experience on the RS. The Öhlins rear combined with the Showa forks give you feedback that lets you push harder and harder with confidence.",
    name: "Sarah Chen",
    role: "Motorcycle Journalist",
    rating: 5,
  },
  {
    quote: "That triple-cylinder sound at high RPM is unlike anything else. The quick shifter is flawless and the TFT screen is crisp and full of useful data. Triumph has raised the bar.",
    name: "Marco Bellini",
    role: "Enthusiast Rider · 7 Years",
    rating: 5,
  },
];

const faqs = [
  {
    q: "What is the warranty on the Street Triple RS 765?",
    a: "The 2026 Triumph Street Triple RS 765 comes with a 2-year unlimited mileage warranty. An extended warranty for up to 5 years is available through Triumph Extend.",
  },
  {
    q: "Is a quickshifter available as standard?",
    a: "Yes. The Triumph Shift Assist Up/Down quickshifter is standard equipment on the RS, allowing clutchless up and downshifts at full throttle.",
  },
  {
    q: "Can the suspension be professionally set up for track use?",
    a: "Absolutely. Both the Showa USD front fork and Öhlins STX40 rear shock are fully adjustable for preload, rebound, and compression. Your dealer can also assist with custom set-up.",
  },
  {
    q: "What colours are available for the 2026 model year?",
    a: "The 2026 Street Triple RS is available in Phantom Black, Carnival Red, and Cosmic Yellow — a new addition exclusive to this model year.",
  },
  {
    q: "Does the RS support the My Triumph Connectivity app?",
    a: "Yes. The RS features Bluetooth connectivity and is compatible with the My Triumph app, enabling turn-by-turn navigation, GoPro control, and music playback from the TFT display.",
  },
];

export default function TestimonialsFAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="testimonials" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#070707] to-[#050505]" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Testimonials */}
        <div className="mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-[1px] bg-[#F6B400]" />
            <span className="text-[#F6B400] text-[10px] tracking-[0.4em] font-bold">RIDER STORIES</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-bebas italic leading-[0.85] mb-16"
            style={{ fontSize: "clamp(48px, 7vw, 110px)" }}
          >
            <span className="text-white">WHAT RIDERS</span>
            <br />
            <span className="text-[#F6B400]">ARE SAYING.</span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.15 }}
                className="group relative p-7 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-[#F6B400]/20 hover:bg-white/[0.04] transition-all duration-500"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <svg key={si} width="12" height="12" viewBox="0 0 12 12" fill="#F6B400">
                      <path d="M6 1l1.4 2.8 3.1.45-2.25 2.2.53 3.1L6 8.1l-2.78 1.45.53-3.1L1.5 4.25l3.1-.45z" />
                    </svg>
                  ))}
                </div>

                <p className="text-white/80 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F6B400]/20 border border-[#F6B400]/30 flex items-center justify-center">
                    <span className="text-[#F6B400] font-bold text-sm">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-[#A9A9A9] text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-[1px] bg-[#F6B400]" />
            <span className="text-[#F6B400] text-[10px] tracking-[0.4em] font-bold">FREQUENTLY ASKED</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-bebas italic leading-[0.85] mb-12"
            style={{ fontSize: "clamp(48px, 7vw, 110px)" }}
          >
            <span className="text-white">YOUR</span>
            <br />
            <span className="text-[#F6B400]">QUESTIONS.</span>
          </motion.h2>

          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                className="rounded-xl border border-white/[0.06] overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors group"
                >
                  <span className="text-white text-sm font-medium pr-4">{faq.q}</span>
                  <div
                    className={`shrink-0 w-7 h-7 rounded-full border border-white/20 flex items-center justify-center transition-all duration-300 ${
                      openFaq === i ? "border-[#F6B400]/40 bg-[#F6B400]/10" : "group-hover:border-white/40"
                    }`}
                  >
                    <motion.div animate={{ rotate: openFaq === i ? 45 : 0 }} transition={{ duration: 0.3 }}>
                      <Plus size={14} className={openFaq === i ? "text-[#F6B400]" : "text-white"} />
                    </motion.div>
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-5 pb-5 border-t border-white/[0.04]">
                        <p className="text-[#A9A9A9] text-sm leading-relaxed pt-4">{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

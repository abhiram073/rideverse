"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaInstagram, FaYoutube, FaFacebook, FaTwitter } from "react-icons/fa";
import { ArrowUp } from "lucide-react";

const footerLinks = {
  "Motorcycle": ["Street Triple RS", "Street Triple R", "Street Triple S", "Speed Triple 1200 RS"],
  "Experience": ["Test Ride", "Track Days", "Rider Training", "Triumph Owners Club"],
  "Company": ["About Triumph", "Careers", "Press Room", "Sustainability"],
  "Support": ["Find a Dealer", "Book Service", "Warranty", "Accessories"],
};

const socials = [
  { Icon: FaInstagram, href: "#", label: "Instagram" },
  { Icon: FaYoutube, href: "#", label: "YouTube" },
  { Icon: FaFacebook, href: "#", label: "Facebook" },
  { Icon: FaTwitter, href: "#", label: "Twitter" },
];

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/[0.06]">
      {/* Background */}
      <div className="absolute inset-0 bg-[#030303]" />
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px",
        }}
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Big Triumph branding */}
        <div className="py-16 border-b border-white/[0.05]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8"
          >
            <div>
              <p className="font-bebas text-[clamp(64px,12vw,200px)] text-white/[0.06] leading-none tracking-tight select-none">
                TRIUMPH
              </p>
              <p className="text-[#A9A9A9] text-xs tracking-[0.4em] mt-2">EST. 1902 · HINCKLEY, ENGLAND</p>
            </div>

            {/* Newsletter */}
            <div className="max-w-sm w-full">
              <p className="text-white text-sm font-semibold mb-1">Stay in the loop</p>
              <p className="text-[#A9A9A9] text-xs mb-4">Get the latest Triumph news, events, and offers.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-full px-4 py-2.5 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#F6B400]/40 transition-colors"
                />
                <button className="bg-[#F6B400] text-black px-5 py-2.5 rounded-full text-xs font-bold hover:bg-white transition-colors">
                  JOIN
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-white/[0.05]">
          {Object.entries(footerLinks).map(([category, links], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.08 }}
            >
              <p className="text-[10px] tracking-[0.3em] text-[#F6B400] font-bold mb-4">{category.toUpperCase()}</p>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[#A9A9A9] text-sm hover:text-white transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-6 py-8">
          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-full border border-white/[0.08] flex items-center justify-center text-[#A9A9A9] hover:text-[#F6B400] hover:border-[#F6B400]/30 transition-all duration-300"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>

          {/* Legal */}
          <p className="text-[#A9A9A9] text-xs text-center">
            © 2026 Triumph Motorcycles Ltd. All rights reserved.
          </p>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-9 h-9 rounded-full border border-white/[0.08] flex items-center justify-center text-[#A9A9A9] hover:text-[#F6B400] hover:border-[#F6B400]/30 transition-all duration-300 group"
          >
            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}

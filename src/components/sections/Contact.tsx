"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505]" />
      <div className="absolute right-0 bottom-0 w-[600px] h-[600px] rounded-full bg-[#F6B400]/[0.03] blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-8 h-[1px] bg-[#F6B400]" />
            <span className="text-[#F6B400] text-[10px] tracking-[0.4em] font-bold">CONTACT & CONFIGURE</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-bebas italic leading-[0.85]"
            style={{ fontSize: "clamp(56px, 8vw, 130px)" }}
          >
            <span className="text-white">MAKE IT</span>
            <br />
            <span className="text-[#F6B400]">YOURS.</span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Contact info */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-[#A9A9A9] leading-relaxed mb-12 max-w-md"
            >
              Ready to experience the Triumph Street Triple RS 765? Visit your nearest authorised dealer, 
              book a test ride, or reach out to our team to configure your perfect machine.
            </motion.p>

            <div className="flex flex-col gap-6">
              {[
                { Icon: MapPin, label: "Find a Dealer", sub: "Locate your nearest Triumph dealer" },
                { Icon: Phone, label: "+1 888 TRIUMPH", sub: "Mon – Fri, 9:00 AM – 6:00 PM" },
                { Icon: Mail, label: "enquiries@triumph.co.uk", sub: "Response within 24 hours" },
              ].map(({ Icon, label, sub }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.12 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-[#F6B400]" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{label}</p>
                    <p className="text-[#A9A9A9] text-xs">{sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] tracking-[0.2em] text-[#A9A9A9] block mb-2">FIRST NAME</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#F6B400]/40 transition-colors"
                  placeholder="John"
                />
              </div>
              <div>
                <label className="text-[10px] tracking-[0.2em] text-[#A9A9A9] block mb-2">LAST NAME</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#F6B400]/40 transition-colors"
                  placeholder="Doe"
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] tracking-[0.2em] text-[#A9A9A9] block mb-2">EMAIL</label>
              <input
                type="email"
                required
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#F6B400]/40 transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="text-[10px] tracking-[0.2em] text-[#A9A9A9] block mb-2">INTEREST</label>
              <select className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#F6B400]/40 transition-colors">
                <option value="" className="bg-[#0a0a0a]">Test Ride</option>
                <option value="" className="bg-[#0a0a0a]">Configure & Order</option>
                <option value="" className="bg-[#0a0a0a]">Dealer Enquiry</option>
                <option value="" className="bg-[#0a0a0a]">Accessories</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] tracking-[0.2em] text-[#A9A9A9] block mb-2">MESSAGE</label>
              <textarea
                rows={4}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/20 focus:outline-none focus:border-[#F6B400]/40 transition-colors resize-none"
                placeholder="Tell us how we can help..."
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className={`flex items-center justify-center gap-2 py-4 rounded-full text-sm font-bold tracking-[0.2em] transition-all duration-300 ${
                sent
                  ? "bg-green-500/20 border border-green-500/40 text-green-400"
                  : "bg-[#F6B400] text-black hover:bg-white shadow-[0_0_30px_rgba(246,180,0,0.3)]"
              }`}
            >
              {sent ? (
                "MESSAGE SENT ✓"
              ) : (
                <>
                  SEND MESSAGE
                  <Send size={14} />
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

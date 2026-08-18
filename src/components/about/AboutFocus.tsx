"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function AboutFocus() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
      className="relative w-full bg-[#0d1014]/60 border border-white/10 rounded p-6 hover:border-brand-accent/30 transition-all duration-300 group hover:translate-y-[-2px] select-none flex flex-col justify-between min-h-[220px] overflow-hidden"
    >
      {/* Background Subtle Wireframe SVG (cryptographic ledger grid node) */}
      <div className="absolute -right-4 -bottom-4 w-36 h-36 opacity-[0.06] pointer-events-none select-none z-0">
        <svg
          viewBox="0 0 100 100"
          fill="none"
          className="w-full h-full stroke-brand-accent stroke-[1.5]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="15" r="4" fill="#fa6400" />
          <circle cx="15" cy="50" r="4" fill="#fa6400" />
          <circle cx="85" cy="50" r="4" fill="#fa6400" />
          <circle cx="50" cy="85" r="4" fill="#fa6400" />
          <line x1="50" y1="15" x2="15" y2="50" />
          <line x1="50" y1="15" x2="85" y2="50" />
          <line x1="15" y1="50" x2="50" y2="85" />
          <line x1="85" y1="50" x2="50" y2="85" />
          <line x1="50" y1="15" x2="50" y2="85" strokeDasharray="3 3" />
          <line x1="15" y1="50" x2="85" y2="50" strokeDasharray="3 3" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Title */}
        <h3 className="font-mono text-[10px] tracking-[0.2em] text-secondary-text/50 uppercase mb-5 border-b border-white/5 pb-4">
          CURRENT FOCUS
        </h3>

        {/* Project Profile Header */}
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-[9px] text-brand-accent font-bold tracking-widest px-1.5 py-0.5 border border-brand-accent/20 rounded bg-brand-accent/5">
              ACTIVE
            </span>
            <h4 className="text-xl font-black text-primary-text tracking-tight uppercase">
              SWIFTCLAIM
            </h4>
          </div>
          <span className="text-xs text-secondary-text tracking-wide font-medium">
            Gasless stablecoin payments
          </span>
          <span className="font-mono text-[9px] text-brand-accent/80 tracking-widest mt-1 uppercase">
            STELLAR / SOROBAN / RUST
          </span>
        </div>
      </div>

      {/* Philosophy Quote & CTA */}
      <div className="relative z-10 mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        {/* Product philosophy quote */}
        <p className="text-xs md:text-sm text-primary-text/90 italic font-mono max-w-[280px]">
          &ldquo;Making crypto payments feel less like crypto.&rdquo;
        </p>

        {/* Action Link */}
        <a
          href="https://github.com/Anurag8500"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-widest text-brand-accent hover:text-brand-accent/80 hover:translate-x-0.5 transition-all duration-300"
        >
          VIEW PROJECT
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </motion.div>
  );
}

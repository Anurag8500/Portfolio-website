"use client";

import { motion } from "framer-motion";

export default function AboutApproach() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
      className="w-full bg-[#0d1014]/60 border border-white/10 rounded p-6 hover:border-brand-accent/30 transition-all duration-300 group hover:translate-y-[-2px] select-none flex flex-col justify-between min-h-[220px]"
    >
      <div>
        {/* Title */}
        <h3 className="font-mono text-[10px] tracking-[0.2em] text-secondary-text/50 uppercase mb-6 border-b border-white/5 pb-4">
          MY APPROACH
        </h3>

        {/* Section philosophy headline */}
        <div className="relative mb-3 w-fit">
          <h4 className="text-lg md:text-xl font-extrabold text-primary-text tracking-tight uppercase">
            BUILD FOR REAL PEOPLE
          </h4>
          <div className="absolute -bottom-1 left-0 w-12 h-[2.5px] bg-brand-accent rounded" />
        </div>
      </div>

      {/* Description copy */}
      <p className="text-xs md:text-sm text-secondary-text/80 leading-relaxed mt-4">
        The goal isn&rsquo;t just to make something technically interesting. It should
        solve a problem, survive real use, and give someone a reason to come
        back.
      </p>
    </motion.div>
  );
}

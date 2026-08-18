"use client";

import { motion } from "framer-motion";

export default function HeroStatus() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="backdrop-blur-md bg-[#11151a]/60 border border-white/10 rounded-lg p-4 font-mono text-xs w-56 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
    >
      <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2">
        <span className="text-secondary-text font-bold tracking-wider">SYSTEM STATUS</span>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-status-green animate-pulse" />
          <span className="text-status-green text-[10px] tracking-widest font-bold">ONLINE</span>
        </div>
      </div>

      <div className="space-y-1.5 text-secondary-text text-[10px]">
        <div className="flex items-center justify-between">
          <span className="tracking-wide">BUILDING</span>
          <span className="text-brand-accent font-semibold">SWIFTCLAIM...</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="tracking-wide">LEARNING</span>
          <span className="text-primary-text font-semibold">SOROBAN & AI...</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="tracking-wide">SHIPPING</span>
          <span className="text-status-green font-semibold">DAILY</span>
        </div>
      </div>
    </motion.div>
  );
}

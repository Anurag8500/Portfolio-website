"use client";

import { motion } from "framer-motion";

export default function AboutProfile() {
  const profileData = [
    { label: "NAME", value: "ANURAG BARDHAN" },
    { label: "ROLE", value: "BUILDER" },
    { label: "FOCUS", value: "FULL-STACK / BLOCKCHAIN / AI / ML" },
    { label: "CURRENTLY", value: "SHIPPING" },
    { label: "LEARNING", value: "SOROBAN / AGENTIC AI" },
    { label: "MODE", value: "BUILD > TALK" },
    { label: "STATUS", value: "ONLINE", isStatus: true },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
      className="w-full bg-[#0d1014]/60 border border-white/10 rounded p-6 font-mono text-xs select-none hover:border-brand-accent/30 transition-all duration-300 group hover:translate-y-[-2px]"
    >
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4 text-[10px] tracking-wider text-secondary-text/60">
        <span className="text-[#35D07F] font-bold">$ whoami</span>
        <div className="flex items-center gap-2">
          <span>SYSTEM PROFILE</span>
          <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
        </div>
      </div>

      {/* Terminal Row List */}
      <div className="flex flex-col gap-3">
        {profileData.map((row, idx) => (
          <div
            key={idx}
            className="grid grid-cols-12 gap-2 py-0.5 leading-relaxed text-secondary-text/90"
          >
            {/* Label */}
            <span className="col-span-4 lg:col-span-3 text-secondary-text/40 tracking-wider">
              {row.label}
            </span>

            {/* Separator Arrow */}
            <span className="col-span-1 text-brand-accent/80 font-bold">
              &rarr;
            </span>

            {/* Value */}
            <span className="col-span-7 lg:col-span-8 font-semibold text-primary-text tracking-wide break-words flex items-center gap-1.5">
              {row.isStatus ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#35D07F] inline-block animate-pulse" />
                  <span className="text-[#35D07F] font-bold">{row.value}</span>
                </>
              ) : (
                row.value
              )}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

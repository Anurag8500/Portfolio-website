"use client";

import { motion } from "framer-motion";
import { Terminal, Bug, Brain, RotateCw } from "lucide-react";

export default function AboutProcess() {
  const steps = [
    {
      num: "01",
      title: "BUILD",
      desc: "Turn ideas into working systems.",
      icon: Terminal,
    },
    {
      num: "02",
      title: "BREAK",
      desc: "Test everything. Find the weak points.",
      icon: Bug,
    },
    {
      num: "03",
      title: "LEARN",
      desc: "Understand why it broke. Get better each time.",
      icon: Brain,
    },
    {
      num: "04",
      title: "REPEAT",
      desc: "Fix it. Improve it. Ship it. Do it again.",
      icon: RotateCw,
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="w-full bg-[#0d1014]/60 border border-white/10 rounded p-6 md:p-8 hover:border-brand-accent/30 transition-all duration-300 group hover:translate-y-[-2px] select-none"
    >
      {/* Title */}
      <h3 className="font-mono text-[10px] tracking-[0.2em] text-secondary-text/50 uppercase mb-8 border-b border-white/5 pb-4">
        MY PROCESS
      </h3>

      {/* Steps Grid Wrapper */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 z-10"
      >
        {/* Desktop Horizontal Connecting Line */}
        <div className="absolute top-[2.25rem] left-[10.5%] right-[10.5%] h-[1px] border-t border-dashed border-white/10 -translate-y-1/2 z-0 hidden md:block" />

        {/* Mobile Vertical Connecting Line */}
        <div className="absolute top-[1.5rem] bottom-[1.5rem] left-[1.625rem] w-[1px] border-l border-dashed border-white/10 z-0 md:hidden" />

        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative flex md:flex-col items-start md:items-center text-left md:text-center gap-4 md:gap-3 z-10 group/step"
            >
              {/* Icon Circle Wrapper */}
              <div className="relative flex-shrink-0 w-[3.25rem] h-[3.25rem] rounded-full border border-white/10 bg-[#11151a] flex items-center justify-center text-secondary-text transition-all duration-300 group-hover/step:border-brand-accent/40 group-hover/step:text-brand-accent">
                <Icon className="w-5 h-5 opacity-70 group-hover/step:opacity-100 transition-opacity" />

                {/* Technical Node Indicator Dot */}
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full border border-white/20 bg-secondary-text group-hover/step:bg-brand-accent group-hover/step:border-brand-accent/40 transition-colors hidden md:block" />
              </div>

              {/* Text Area */}
              <div className="flex flex-col md:items-center">
                {/* Number & Title */}
                <div className="flex items-center gap-2 md:justify-center mb-1">
                  <span className="font-mono text-[9px] tracking-wider text-brand-accent font-bold">
                    {step.num}
                  </span>
                  <h4 className="font-mono text-xs font-bold text-primary-text tracking-widest">
                    {step.title}
                  </h4>
                </div>

                {/* Description */}
                <p className="text-xs text-secondary-text/80 leading-relaxed max-w-[200px] md:mx-auto">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}

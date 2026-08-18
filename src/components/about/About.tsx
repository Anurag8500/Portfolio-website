"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import AboutProfile from "./AboutProfile";
import AboutProcess from "./AboutProcess";
import AboutApproach from "./AboutApproach";
import AboutFocus from "./AboutFocus";

export default function About() {
  const [isCopied, setIsCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyContact = () => {
    navigator.clipboard.writeText("anuragbardhan974@gmail.com");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-24 overflow-hidden bg-[#080a0d] border-t border-white/5 z-10"
    >
      {/* Side Section Indicator (Desktop Only) */}
      <div className="absolute left-6 xl:left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-6 text-secondary-text/30 font-mono text-xs pointer-events-none select-none">
        <span className="text-brand-accent font-bold tracking-widest">02</span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="rotate-90 origin-center whitespace-nowrap text-[9px] tracking-[0.3em] font-bold text-primary-text/40 py-2">
          ABOUT
        </span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/80 shadow-[0_0_8px_#fa6400]" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 relative z-20">
        {/* Top Segment: Headline & Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start mb-16">
          {/* Left Block: Identity Intro */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 flex flex-col items-start text-left relative z-20"
          >
            {/* Monospace section label badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1 bg-[#0d1014]/80 backdrop-blur-sm border border-brand-accent/30 rounded text-[10px] font-mono tracking-[0.2em] text-brand-accent mb-6 select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
              ABOUT ME
            </motion.div>

            {/* Headline */}
            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-primary-text leading-[1.05] mb-6 uppercase select-none"
            >
              THINK IT.{" "}
              <span className="text-brand-accent block relative w-fit">
                BUILD IT.
                <span className="absolute bottom-1 left-0 w-full h-[3px] bg-brand-accent/20 rounded" />
              </span>{" "}
              BREAK IT.
            </motion.h2>

            {/* Paragraph 1 */}
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base text-secondary-text leading-relaxed max-w-2xl mb-4 select-none"
            >
              I’m Anurag Bardhan, a 3rd year CSE student and builder working
              across Full-stack, Blockchain, AI and ML. I like taking messy
              ideas, figuring out how they should work, and turning them into
              products that actually run.
            </motion.p>

            {/* Paragraph 2 */}
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base text-secondary-text leading-relaxed max-w-2xl select-none"
            >
              Most of what I learn comes from building. Hackathons, open source,
              experiments, and whatever idea I’m currently obsessed with.
            </motion.p>
          </motion.div>

          {/* Right Block: System Profile Terminal Card */}
          <div className="lg:col-span-5 w-full">
            <AboutProfile />
          </div>
        </div>

        {/* Bottom Segment: Process, Approach, and Focus Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Row 1: Full-Width Process Flow */}
          <div className="lg:col-span-12">
            <AboutProcess />
          </div>

          {/* Row 2 Col 1: Approach card */}
          <div className="lg:col-span-5 flex">
            <AboutApproach />
          </div>

          {/* Row 2 Col 2: Active project card */}
          <div className="lg:col-span-7 flex">
            <AboutFocus />
          </div>
        </div>

        {/* Section bottom status footer bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-6 gap-4 font-mono text-[9px] text-secondary-text/60 tracking-[0.25em] select-none"
        >
          {/* Availability Status */}
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-status-green animate-pulse" />
            AVAILABLE FOR BUILDING
          </div>

          {/* Central Call to Action banner */}
          <div className="text-primary-text/40 hidden md:block">
            [ LET&rsquo;S BUILD SOMETHING REAL ]
          </div>

          {/* Contact Identifier Address */}
          <button
            onClick={handleCopyContact}
            className="flex items-center gap-1.5 hover:text-primary-text transition-colors cursor-pointer group"
            title="Copy Contact Email"
          >
            <span>@ANURAG.BARDHAN</span>
            {isCopied ? (
              <Check className="w-3.5 h-3.5 text-status-green" />
            ) : (
              <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
            )}
          </button>
        </motion.div>
      </div>
    </section>
  );
}

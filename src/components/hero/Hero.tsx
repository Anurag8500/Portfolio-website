"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDown, Copy, Check } from "lucide-react";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [scrollOpacity, setScrollOpacity] = useState(1);
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const opacity = Math.max(0, 1 - scrollPos / 300);
      setScrollOpacity(opacity);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyIdentifier = () => {
    navigator.clipboard.writeText("0xANURAG_BARDHAN");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const, // premium custom cubic-bezier
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#080a0d] z-10">
      {/* Background Grids and glows mapped from globals.css */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <div className="tech-grid" />
        <div className="ambient-glow-top-right" />
        <div className="ambient-glow-left" />
      </motion.div>

      {/* Far Left Side Section Indicator (Desktop Only) */}
      <motion.div
        initial={{ opacity: 0, x: -15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="absolute left-6 xl:left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-6 text-secondary-text/30 font-mono text-xs pointer-events-none select-none"
      >
        <span className="text-brand-accent font-bold tracking-widest">01</span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="rotate-90 origin-center whitespace-nowrap text-[9px] tracking-[0.3em] font-bold text-primary-text/40 py-2">
          HOME
        </span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/80 shadow-[0_0_8px_#fa6400]" />
      </motion.div>

      {/* Atmospheric Background Layer Visual */}
      <HeroVisual />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column (Content & HTML Typography) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left relative z-20"
          >
            {/* Monospace Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1 bg-[#0d1014]/80 backdrop-blur-sm border border-brand-accent/30 rounded text-[10px] font-mono tracking-[0.2em] text-brand-accent mb-6 select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
              WELCOME TO MY PORTFOLIO
            </motion.div>

            {/* Giant Name Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[82px] xl:text-[92px] font-extrabold tracking-tight text-primary-text leading-[0.95] mb-6 select-none"
            >
              ANURAG
              <span className="text-brand-accent block relative w-fit">
                BARDHAN
                <span className="absolute bottom-2 left-0 w-full h-[4px] bg-brand-accent/30 rounded" />
              </span>
            </motion.h1>

            {/* Tagline / Secondary Headline */}
            <motion.h2
              variants={itemVariants}
              className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-primary-text leading-tight mb-4 select-none"
            >
              BUILDING THE FUTURE,{" "}
              <span className="text-brand-accent">
                ONE BLOCK
              </span>{" "}
              AT A TIME.
            </motion.h2>

            {/* Headline Subtitle / Identity details */}
            <motion.p
              variants={itemVariants}
              className="text-xs font-mono tracking-widest text-[#fa6400]/90 font-bold mb-4 uppercase"
            >
              CSE STUDENT · FULL-STACK BUILDER · BLOCKCHAIN DEVELOPER · AI
            </motion.p>

            {/* Philosophy Statement */}
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base text-secondary-text font-mono leading-relaxed max-w-xl mb-8 select-none"
            >
              <span className="text-brand-accent font-bold">/</span> I prefer{" "}
              <span className="text-brand-accent font-bold">proof of work</span>{" "}
              over a proof of concept.
            </motion.p>

            {/* Action CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-12"
            >
              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-accent hover:bg-brand-accent/90 text-[#080a0d] font-bold text-xs tracking-widest uppercase rounded transition-all duration-300 shadow-[0_4px_20px_rgba(250,100,0,0.15)] hover:shadow-[0_4px_25px_rgba(250,100,0,0.25)] hover:translate-y-[-1px] active:translate-y-0"
              >
                EXPLORE MY WORK
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="https://github.com/Anurag8500"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/10 hover:border-white/20 bg-[#0d1014]/50 hover:bg-[#11151a]/80 text-primary-text font-bold text-xs tracking-widest uppercase rounded transition-all duration-300 hover:translate-y-[-1px] active:translate-y-0"
              >
                <svg
                  className="w-4 h-4 text-secondary-text group-hover:text-primary-text fill-current transition-colors"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                GITHUB
              </a>
            </motion.div>

            {/* Technical System Status Row */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-between border-t border-white/5 pt-6 w-full max-w-lg font-mono text-[10px] text-secondary-text/80 tracking-widest select-none"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-status-green animate-pulse" />
                AVAILABLE FOR BUILDING
              </div>
              <button
                onClick={handleCopyIdentifier}
                className="flex items-center gap-1.5 hover:text-primary-text transition-colors cursor-pointer group"
                title="Copy Identity Address"
              >
                <span>0xANURAG...BARDHAN</span>
                {isCopied ? (
                  <Check className="w-3.5 h-3.5 text-status-green" />
                ) : (
                  <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                )}
              </button>
            </motion.div>
          </motion.div>


        </div>
      </div>

      {/* Bottom Scroll to Explore Indicator */}
      <motion.div
        style={{ opacity: scrollOpacity }}
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, 8, 0],
              }
        }
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[9px] tracking-[0.35em] text-secondary-text/40 select-none pointer-events-none"
      >
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown className="w-4 h-4 text-brand-accent/50" />
      </motion.div>
    </section>
  );
}

"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent } from "framer-motion";
import { Trophy, Calendar } from "lucide-react";

interface Milestone {
  id: string;
  date: string;
  title: string;
  location: string;
  subTitle?: string;
  description: React.ReactNode;
  milestoneTitle: string;
  type: "compact" | "medium" | "large" | "current";
  trophy?: string;
  techTags: string[];
}

const MILESTONES: Milestone[] = [
  {
    id: "hackheritage",
    date: "AUG 2025",
    title: "HackHeritage 3.0",
    location: "Heritage Institute : Aug 22 - 23, 2025",
    subTitle: "HH309 : E-Governance",
    description: (
      <>
        My <span className="text-brand-accent font-bold">first hackathon</span> experience. Built an e-governance platform to automate NAAC and NIRF institutional accreditation data collection.
      </>
    ),
    milestoneTitle: "Hackathon initiation node.",
    type: "compact",
    techTags: ["NAAC", "DATA", "NAST"]
  },
  {
    id: "calcutta-hacks",
    date: "DEC 2025",
    title: "Calcutta Hacks",
    location: "Techno India : Dec 27 - 28, 2025",
    subTitle: "KAIRO",
    description: (
      <>
        Designed Kairo task assistant. Got introduced to{" "}
        <span className="text-brand-accent font-bold">AI agents</span> and{" "}
        <span className="text-brand-accent font-bold">Langflow</span> workflow automation.
      </>
    ),
    milestoneTitle: "AI agent architecture study.",
    type: "compact",
    techTags: ["AI AGENTS", "LANGFLOW"]
  },
  {
    id: "eibs",
    date: "JAN 2026",
    title: "EIBS 2.0 : Blockchain Summit",
    location: "IIT Kharagpur : Jan 17 - 18, 2026",
    subTitle: "$ALVUS",
    description: (
      <>
        First time got introduced to the{" "}
        <span className="text-brand-accent font-bold">blockchain and web3 space</span>. Created transparent disaster-relief stablecoin distribution Smart Contracts.
      </>
    ),
    milestoneTitle: "Discovery of Web3 and Smart Contracts.",
    type: "large",
    trophy: "🏆 TOP 10 GRAND FINALIST : Team NexChain",
    techTags: ["USDC", "SOLIDITY", "WEB3"]
  },
  {
    id: "diversion",
    date: "FEB - MAR 2026",
    title: "Diversion 2K26",
    location: "IEM Kolkata : Feb 28 - Mar 1, 2026",
    subTitle: "Veridus",
    description: (
      <>
        Got introduced to the{" "}
        <span className="text-brand-accent font-bold">Algorand Ecosystem</span>. Created blockchain-backed tamper-proof digital degree certificates via the Veridus project.
      </>
    ),
    milestoneTitle: "Decentralized real-world applications.",
    type: "medium",
    techTags: ["ALGORAND", "METADATA", "VERIDUS"]
  },
  {
    id: "dakshh",
    date: "MAR 2026",
    title: "Vibe-A-Thon : DAKSHH",
    location: "Heritage Institute : Mar 14, 2026",
    subTitle: "Algora",
    description: (
      <>
        Integrated{" "}
        <span className="text-brand-accent font-bold">AI agents and blockchain technology</span>. Built pay-per-execution AI marketplace, introducing me to the{" "}
        <span className="text-brand-accent font-bold">Avalanche ecosystem</span>.
      </>
    ),
    milestoneTitle: "AI and Web3 system bridge.",
    type: "medium",
    techTags: ["AVALANCHE", "ESCROW"]
  },
  {
    id: "hackforge",
    date: "APR 2026",
    title: "HackForge : Srijan '26",
    location: "Jadavpur University : Apr 11 - 12, 2026",
    subTitle: "AgriGo",
    description: (
      <>
        Introduced to{" "}
        <span className="text-brand-accent font-bold">Machine Learning</span>. Designed yield prediction crop risk ML advisory tools using soil and climate data.
      </>
    ),
    milestoneTitle: "First hands-on ML integration.",
    type: "large",
    trophy: "🥇 1ST POSITION : WINNER",
    techTags: ["ML MODEL", "PYTHON", "CLIMATE"]
  },
  {
    id: "innovatrix",
    date: "APR 2026",
    title: "Innovatrix : Avenir",
    location: "NSEC Kolkata : Apr 17 - 18, 2026",
    subTitle: "CampusMart",
    description: (
      <>
        Built college-scoped closed-loop circular marketplace supporting rental and bidding tools, improving my{" "}
        <span className="text-brand-accent font-bold">product thinking</span> and full-stack UX.
      </>
    ),
    milestoneTitle: "Product thinking and full-stack UX.",
    type: "medium",
    trophy: "🥈 2ND RUNNER-UP : TEAM",
    techTags: ["SOCKET.IO", "MONGODB", "AI"]
  },
  {
    id: "stellar-ic",
    date: "APR 2026 : ACTIVE BUILD",
    title: "Stellar Inner Circle : Kolkata",
    location: "Joined : Apr 25, 2026",
    subTitle: "Entering the Stellar Ecosystem",
    description: (
      <>
        Actively building smart contracts, DeFi primitives, DEX mechanics, and tokenomics. Sponsoring trustlines and on-chain payment structures via{" "}
        <span className="text-brand-accent font-bold">Soroban and Rust</span>.
      </>
    ),
    milestoneTitle: "Infrastructure explorer and active builder.",
    type: "current",
    techTags: ["STELLAR", "SOROBAN", "RUST", "DEFI"]
  }
];

const TRACK_STEPS = [
  { name: "HACKATHONS" },
  { name: "AI AGENTS" },
  { name: "WEB3 INTRO" },
  { name: "DAPPS" },
  { name: "AI X WEB3" },
  { name: "ML PIPELINES" },
  { name: "UX PRODUCTS" },
  { name: "STELLAR DEFI" }
];

export default function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState<number>(0);
  
  // Track scroll progression of this section specifically
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rawScaleY = useTransform(scrollYProgress, [0.1, 0.9], [0, 1]);
  const scaleY = useSpring(rawScaleY, { stiffness: 100, damping: 25, restDelta: 0.001 });

  // Map scroll progress dynamically to the 8 progression steps
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // scale to 0-7 indexes matching the stages array
    const step = Math.min(Math.floor(latest * 8.5), 7);
    setActiveStep(step);
  });

  return (
    <section
      ref={containerRef}
      id="journey"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-24 overflow-hidden bg-[#080a0d] border-t border-white/5 z-10"
    >
      {/* Side Section Indicator (Desktop Only) */}
      <div className="absolute left-6 xl:left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-6 text-secondary-text/30 font-mono text-xs pointer-events-none select-none">
        <span className="text-brand-accent font-bold tracking-widest">05</span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="rotate-90 origin-center whitespace-nowrap text-[9px] tracking-[0.3em] font-bold text-primary-text/40 py-2">
          JOURNEY
        </span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/80 shadow-[0_0_8px_#fa6400]" />
      </div>

      <div className="w-full max-w-5xl mx-auto px-6 md:px-8 relative z-20">
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="flex flex-col items-start text-left mb-12 max-w-3xl select-none"
        >
          {/* Monospace Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0d1014]/80 backdrop-blur-sm border border-brand-accent/30 rounded text-[10px] font-mono tracking-[0.2em] text-brand-accent mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
            04 / BUILDER HISTORY
          </div>

          {/* Large Headline */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-primary-text leading-[1.05] mb-6 uppercase">
            THE JOURNEY LOG
          </h2>

          {/* Supporting Description */}
          <p className="text-sm md:text-base text-secondary-text leading-relaxed font-medium">
            Scroll down to trace my path. Past and future milestones fade away, focusing only on the current active log entry.
          </p>
        </motion.div>

        {/* Scroll-Linked Horizontal Evolution Progress Rail (Desktop Only) */}
        <div className="relative w-full px-2 mb-20 hidden md:block select-none">
          {/* Base Background Track Line */}
          <div className="absolute left-0 right-0 top-1.5 -translate-y-1/2 h-[1px] bg-white/5 rounded pointer-events-none" />

          {/* Orange Scroll Progress Overlay line */}
          <div className="absolute left-0 right-0 top-1.5 -translate-y-1/2 h-[1px] pointer-events-none">
            <motion.div
              style={{ scaleX: scaleY }}
              className="w-full h-full bg-brand-accent origin-left shadow-[0_0_10px_#fa6400]"
            />
          </div>

          {/* Stepper Nodes */}
          <div className="flex items-center justify-between w-full relative z-10">
            {TRACK_STEPS.map((step, idx) => {
              const isPassed = activeStep >= idx;
              const isActive = activeStep === idx;

              return (
                <div key={idx} className="flex flex-col items-center flex-1">
                  {/* Stepper Dot */}
                  <div
                    className={`w-3 h-3 rounded-full border bg-[#080a0d] transition-all duration-300 flex items-center justify-center relative z-20 ${
                      isPassed
                        ? "border-brand-accent scale-110 shadow-[0_0_8px_#fa6400]"
                        : "border-white/10"
                    }`}
                  >
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#35D07F] animate-pulse" />
                    )}
                  </div>

                  {/* Clean Monospace Label */}
                  <span
                    className={`block font-mono text-[9px] tracking-widest mt-3 transition-colors duration-300 text-center uppercase whitespace-nowrap ${
                      isActive
                        ? "text-brand-accent font-bold"
                        : isPassed
                        ? "text-primary-text/75"
                        : "text-secondary-text/30"
                    }`}
                  >
                    {step.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile/Tablet Simple Stage Counter (below md) */}
        <div className="w-full p-4.5 bg-[#0d1014]/40 border border-white/5 rounded-xl mb-12 text-left md:hidden select-none">
          <div className="font-mono text-[9px] text-secondary-text/30 uppercase tracking-widest mb-1.5">
            $ query --active-stage
          </div>
          <div className="flex items-center justify-between text-xs font-mono font-bold text-secondary-text">
            <span className="text-[#35D07F]">
              STAGE 0{activeStep + 1} / 0{TRACK_STEPS.length}
            </span>
            <span className="text-brand-accent uppercase animate-pulse">
              [{TRACK_STEPS[activeStep].name}]
            </span>
          </div>
        </div>

        {/* Scroll-Linked Wave Timeline */}
        <div className="relative w-full flex flex-col items-center">
          {/* Central scroll-linked timeline rail (Desktop) */}
          <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-4 bottom-4 w-[1px] bg-white/5 hidden md:block">
            <motion.div
              style={{ scaleY }}
              className="w-full h-full bg-gradient-to-b from-brand-accent via-brand-accent to-transparent origin-top shadow-[0_0_12px_#fa6400]"
            />
          </div>

          {/* Left scroll-linked timeline rail (Mobile Collapse) */}
          <div className="absolute left-4 top-4 bottom-4 w-[1px] bg-white/5 md:hidden">
            <motion.div
              style={{ scaleY }}
              className="w-full h-full bg-gradient-to-b from-brand-accent via-brand-accent to-transparent origin-top shadow-[0_0_12px_#fa6400]"
            />
          </div>

          {/* Timeline Nodes */}
          <div className="w-full flex flex-col gap-28 md:gap-36 relative z-10">
            {MILESTONES.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              const isCurrent = milestone.type === "current";

              return (
                <div
                  key={milestone.id}
                  className="w-full flex md:items-center relative"
                >
                  {/* Central Node Indicator Connector */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-2 z-20 pointer-events-none select-none">
                    <div
                      className={`w-3.5 h-3.5 rounded-full bg-[#080a0d] border-2 flex items-center justify-center transition-all duration-300 ${
                        isCurrent
                          ? "border-brand-accent scale-125 shadow-[0_0_10px_#fa6400]"
                          : "border-white/20"
                      }`}
                    >
                      {isCurrent ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#35D07F] animate-pulse" />
                      ) : (
                        <span className="w-1 h-1 rounded-full bg-white/10" />
                      )}
                    </div>
                  </div>

                  {/* Borderless Text Node Container with viewport-linked exit and entrance opacity triggers */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85, filter: "blur(3px)", y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
                    viewport={{ once: false, amount: 0.65, margin: "-10% 0px -10% 0px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
                    className={`w-full pl-10 md:pl-0 md:w-1/2 text-left flex flex-col select-none ${
                      isEven ? "md:pr-16 md:text-right md:items-end" : "md:pl-16 md:self-end md:ml-auto"
                    }`}
                  >
                    {/* Date Param */}
                    <div className="flex items-center gap-1.5 font-mono text-[10.5px] font-bold text-brand-accent tracking-widest mb-2.5">
                      <Calendar className="w-3.5 h-3.5 text-brand-accent animate-pulse" />
                      <span className="uppercase">{milestone.date}</span>
                    </div>

                    {/* Reward Tag */}
                    {milestone.trophy && (
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand-accent/15 border border-brand-accent/40 rounded-lg font-mono text-[10px] sm:text-[10.5px] font-black text-brand-accent uppercase mb-3.5 tracking-wider shadow-[0_0_12px_rgba(250,100,0,0.25)] animate-pulse">
                        <Trophy className="w-3.5 h-3.5 text-brand-accent" />
                        <span>{milestone.trophy}</span>
                      </div>
                    )}

                    {/* Event Name */}
                    <h3 className="text-2xl sm:text-3xl font-black text-primary-text uppercase tracking-tight leading-none mb-1">
                      {milestone.title}
                    </h3>

                    {/* Built Project Subtitle */}
                    <span className="font-mono text-xs text-[#35D07F] font-bold mb-3.5 uppercase">
                      {milestone.subTitle}
                    </span>

                    {/* Concise Summary */}
                    <p className={`text-secondary-text/75 font-medium leading-relaxed mb-4 max-w-md ${
                      isEven ? "md:text-right" : "text-left"
                    }`}>
                      {milestone.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-5 justify-start md:justify-end">
                      {milestone.techTags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 bg-[#11151a]/85 border border-white/5 rounded text-[9px] font-mono text-secondary-text/80 uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Location Metadata */}
                    <div className="font-mono text-[9.5px] text-secondary-text/30 uppercase">
                      {milestone.location}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Signature Closing Line */}
        <div className="mt-28 text-center select-none">
          <span className="font-mono text-[9px] text-secondary-text/40 tracking-[0.3em] uppercase">
            Proof of work over proof of concept.
          </span>
        </div>
      </div>
    </section>
  );
}

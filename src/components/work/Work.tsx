"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronLeft, ChevronRight, X, Terminal, Trophy } from "lucide-react";

// Custom SVG path for GitHub Brand Logo
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

interface Project {
  id: string;
  name: string;
  tagline: string;
  shortDesc: string;
  detailedDesc: string;
  features: string[];
  techStack: string[];
  contextLabel: string;
  githubUrl: string;
  liveUrl?: string;
  mainTechLabel: string;
  cmd: string;
}

const PROJECTS: Project[] = [
  {
    id: "swiftclaim",
    name: "SWIFTCLAIM",
    tagline: "Send stablecoins. Skip the setup.",
    shortDesc: "Gasless stablecoin payment infrastructure on Stellar that lets users send USDC/EURC to active wallets or onboard empty \"ghost\" wallets through secure SwiftLink escrow.",
    detailedDesc: "SwiftClaim is a decentralized, non-custodial payment and escrow protocol built on Stellar and Soroban to remove one of the biggest barriers in crypto payments: wallet onboarding.\n\nInstead of requiring recipients to already have an activated wallet, native XLM for fees, or pre-configured trustlines, SwiftClaim can detect whether a recipient is an active wallet or an empty/unregistered \"ghost wallet.\" Active wallets can receive stablecoins directly, while ghost wallets can receive funds through a secure SwiftLink escrow flow that allows the recipient to claim their funds after onboarding.\n\nThe system supports USDC and EURC, gas sponsorship, secure shareable payment links, Soroban smart-contract escrow, treasury-based settlement, and real-time Stellar Testnet/Soroban RPC integration.",
    features: [
      "Gasless stablecoin transfers (USDC/EURC)",
      "Active-wallet direct transfers",
      "“Ghost wallet” onboarding mechanics",
      "SwiftLink secure shareable payment escrows",
      "Soroban smart-contract execution",
      "Non-custodial account activation sponsorship",
      "Treasury-based settlement & RPC validation"
    ],
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Stellar SDK",
      "Soroban RPC",
      "Horizon API",
      "Rust (Smart Contracts)",
      "Tailwind CSS"
    ],
    contextLabel: "BUILT FOR — STELLAR INNER CIRCLE · KOLKATA",
    githubUrl: "https://github.com/Anurag8500/SwiftClaim-Stellar",
    liveUrl: "https://swiftclaim-stellar.vercel.app/",
    mainTechLabel: "STELLAR / SOROBAN / RUST",
    cmd: "inspect --node swiftclaim"
  },
  {
    id: "salvus",
    name: "SALVUS",
    tagline: "Transparent aid. Programmable relief.",
    shortDesc: "A blockchain-based disaster-relief infrastructure for transparent, controlled and auditable USDC distribution.",
    detailedDesc: "SALVUS is a blockchain-powered disaster-relief and humanitarian funding platform designed to make aid distribution more transparent, controlled and auditable.\n\nThe system uses USDC-based smart-contract escrow campaigns to manage relief funds while enforcing spending restrictions at the contract level. Rather than relying entirely on manual tracking, campaigns can define who is eligible to receive funds and how much can be distributed.\n\nThe project combines traditional disaster-relief workflows with programmable blockchain constraints so that aid rules become enforceable by the underlying smart contract.",
    features: [
      "USDC disaster-relief smart contract escrow",
      "Dynamic beneficiary whitelisting",
      "Campaign-level category spending caps",
      "Per-beneficiary total spending limits",
      "Transparent on-chain audit trail logging"
    ],
    techStack: [
      "Solidity",
      "Hardhat",
      "Ethers.js",
      "Wagmi",
      "RainbowKit",
      "Next.js",
      "MongoDB"
    ],
    contextLabel: "TOP 10 GRAND FINALIST — EIBS 2.0 · IIT KHARAGPUR",
    githubUrl: "https://github.com/Anurag8500/salvus1",
    liveUrl: "https://salvus0.vercel.app/",
    mainTechLabel: "USDC / ETHEREUM / SOLIDITY",
    cmd: "inspect --node salvus"
  },
  {
    id: "agrigo",
    name: "AGRIGO",
    tagline: "Predict yield before the season decides.",
    shortDesc: "AI-powered precision farming platform that combines climate, soil and agricultural data to predict yield risks and provide actionable farming recommendations.",
    detailedDesc: "AgriGo is a climate-aware agricultural intelligence platform designed to help farmers make better decisions before and during the growing season.\n\nInstead of presenting farmers with complicated datasets, AgriGo transforms agricultural and environmental information into practical recommendations. Users can provide farm and soil information, after which the platform performs climate analysis and produces yield predictions, risk indicators and actionable recommendations.\n\nThe platform combines historical climate information with agricultural and environmental data to understand factors such as rainfall, temperature, humidity, soil conditions and seasonal patterns.",
    features: [
      "AI statistical crop yield risk prediction",
      "Climate parameters intelligence parsing",
      "Soil-health diagnostics metrics",
      "Precision irrigation frequency adjustment models",
      "Risk visualization dashboards"
    ],
    techStack: [
      "AI / ML",
      "Python",
      "Machine Learning Algorithms",
      "Next.js",
      "Tailwind CSS",
      "MongoDB"
    ],
    contextLabel: "1ST PLACE — HACKFORGE · JADAVPUR UNIVERSITY",
    githubUrl: "https://github.com/Anurag8500/agrigo-ai0",
    liveUrl: "https://agrigo-ai.vercel.app/",
    mainTechLabel: "AI / MACHINE LEARNING / PYTHON",
    cmd: "inspect --node agrigo"
  },
  {
    id: "campusmart",
    name: "CAMPUSMART",
    tagline: "Give campus stuff a second life.",
    shortDesc: "A closed-loop campus marketplace where students can buy, sell, trade, rent and auction academic and hostel items within their college community.",
    detailedDesc: "CampusMart is a full-stack circular-economy marketplace designed specifically for college campuses.\n\nStudents often finish semesters with textbooks, lab equipment, electronics, hostel furniture and other items they no longer need, while other students need those exact same items. CampusMart turns this waste into a closed-loop peer-to-peer campus economy.\n\nThe platform allows students to buy, sell, trade, rent and request products within their own college community. College-scoped feeds prevent the marketplace from becoming a generic e-commerce platform.",
    features: [
      "College-scoped buy, sell, rent & request feeds",
      "Live timed auctions with automatic bid tracking",
      "Real-time Socket.IO chat with unread counters",
      "AI image-based condition verification (Gemini 2.5)",
      "Fair Price Checker market comparison",
      "Razorpay gateway integration with UPI flow",
      "Carbon offsets & diverted waste metrics"
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "Socket.IO",
      "Mongoose / MongoDB",
      "NextAuth v5",
      "Google Gemini 2.5 Flash",
      "Razorpay"
    ],
    contextLabel: "2ND RUNNER UP — INNOVATRIX · AVENIR ’26 · NSEC",
    githubUrl: "https://github.com/Anurag8500/CampusMart-Innovatrix",
    liveUrl: "https://innovatrix-sigma.vercel.app/",
    mainTechLabel: "FULL-STACK / SOCKET.IO / AI",
    cmd: "inspect --node campusmart"
  },
  {
    id: "veridus",
    name: "VERIDUS",
    tagline: "The truth behind every degree.",
    shortDesc: "A blockchain-based academic credential platform for issuing, owning and instantly verifying tamper-resistant digital degrees.",
    detailedDesc: "VERIDUS is a blockchain-powered academic credential verification platform designed to solve the problem of unreliable and slow academic-document verification.\n\nInstitutions can issue digital academic credentials, students can permanently access and share them, and employers or other organizations can verify their authenticity through a simple verification flow. The system creates a cryptographically secured record of credential information.",
    features: [
      "Institution degree issuing portal",
      "Blockchain-backed immutable credential hashes",
      "Student digital credential ownership dashboard",
      "Instant employer verification portal via QR-sharing",
      "Tamper-resistant digital degree certificates"
    ],
    techStack: [
      "Blockchain Smart Contracts",
      "Wagmi",
      "RainbowKit",
      "Next.js",
      "Tailwind CSS",
      "MongoDB"
    ],
    contextLabel: "DIVERSION 2K26",
    githubUrl: "https://github.com/Anurag8500/Veridus-Diversion2K26",
    liveUrl: "https://veridus.vercel.app/",
    mainTechLabel: "BLOCKCHAIN / SMART CONTRACTS / WEB3",
    cmd: "inspect --node veridus"
  },
  {
    id: "bidblaze",
    name: "BIDBLAZE 2.0",
    tagline: "Auctions, settled on-chain.",
    shortDesc: "A decentralized auction dApp on Stellar where users create timed auctions, bid in real time and finalize winners through Soroban smart contracts.",
    detailedDesc: "BidBlaze is a decentralized auction platform built on the Stellar blockchain using Soroban smart contracts written in Rust.\n\nThe project brings a complete auction lifecycle on-chain. Sellers can create timed auctions with custom starting bids, other Stellar wallet users can participate in bidding, and auctions can be finalized through smart-contract logic.",
    features: [
      "Timed on-chain auctions creation",
      "Real-time bid placement mechanics",
      "Stellar Freighter wallet transaction signing",
      "Soroban smart contracts compiled in Rust",
      "Direct winner-to-seller XLM payment logic"
    ],
    techStack: [
      "Next.js 16",
      "Stellar SDK",
      "Soroban RPC",
      "Rust Smart Contracts",
      "MongoDB",
      "Freighter Wallet"
    ],
    contextLabel: "STELLAR BUILDER CHALLENGE · LEVEL 3",
    githubUrl: "https://github.com/Anurag8500/StellarLevel3-BidBlaze2.0",
    liveUrl: "https://stellar-bidblaze20.vercel.app/",
    mainTechLabel: "STELLAR / SOROBAN / RUST",
    cmd: "inspect --node bidblaze"
  },
  {
    id: "yaplog",
    name: "YAPLOG",
    tagline: "Talk freely. Remember everything.",
    shortDesc: "An AI-powered personal memory companion that turns everyday conversations and thoughts into structured, searchable and evolving memories.",
    detailedDesc: "YAPLOG is a personal AI memory and journaling system designed around a simple idea: people think naturally, but traditional productivity and journaling tools force them to structure everything themselves.\n\nInstead of asking users to carefully organize notes, YAPLOG allows them to simply talk or write. AI understands the user's intent, activities, goals, emotions, plans and important context, then transforms those unstructured thoughts into structured long-term memory.",
    features: [
      "Zero-friction voice/text unstructured capture",
      "Intent, activity, and emotional parsing AI",
      "Evolving daily memories intelligent merging",
      "Semantic recall natural-language query questions",
      "Daily reflective summary and weekly patterns"
    ],
    techStack: [
      "AI / NLP",
      "Ollama",
      "Llama 3 8B Local running",
      "Semantic Search Vectors",
      "Next.js",
      "MongoDB"
    ],
    contextLabel: "PERSONAL AI MEMORY COMPANION",
    githubUrl: "https://github.com/Anurag8500/yaplog",
    liveUrl: "https://yaplog-ai.vercel.app/",
    mainTechLabel: "AI / NLP / SEMANTIC MEMORY",
    cmd: "inspect --node yaplog"
  },
  {
    id: "algora",
    name: "ALGORA",
    tagline: "Pay only when AI works.",
    shortDesc: "A Web3 AI-agent marketplace where users pay per execution while developers monetize AI agents through programmable blockchain payments.",
    detailedDesc: "Algora is a decentralized AI-agent marketplace built around pay-per-execution AI.\n\nTraditional AI platforms commonly rely on subscriptions or API keys. Algora instead allows developers to list AI agents and charge users whenever an agent is actually executed. Before an AI agent runs, the user's payment is verified. Funds are protected through blockchain-based payment infrastructure.",
    features: [
      "Decentralized pay-per-execution marketplace",
      "Smart-contract payment validation & escrow",
      "Failsafe execution refund automation flow",
      "Secure backend proxy credential hiding",
      "In-memory isolated file parsing sandbox"
    ],
    techStack: [
      "Wagmi",
      "RainbowKit",
      "Solidity Smart Contracts",
      "Ethers.js",
      "Express Backend API",
      "MongoDB",
      "Next.js"
    ],
    contextLabel: "DAKSH · Heritage Institute of Technology",
    githubUrl: "https://github.com/Anurag8500/Algora-Dakshh",
    mainTechLabel: "WEB3 / SOLIDITY / AVAP FUJI",
    cmd: "inspect --node algora"
  }
];

export default function Work() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Prevent background scroll when inspector modal is active
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % PROJECTS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  // Build the list of visible cards stacked together
  const getVisibleCards = () => {
    const cards = [];
    for (let i = 0; i < 3; i++) {
      cards.push({
        project: PROJECTS[(currentIndex + i) % PROJECTS.length],
        depth: i,
        indexInList: (currentIndex + i) % PROJECTS.length
      });
    }
    return cards;
  };

  return (
    <section
      id="work"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-24 overflow-hidden bg-[#080a0d] border-t border-white/5 z-10"
    >
      {/* Side Section Indicator (Desktop Only) */}
      <div className="absolute left-6 xl:left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-6 text-secondary-text/30 font-mono text-xs pointer-events-none select-none">
        <span className="text-brand-accent font-bold tracking-widest">04</span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="rotate-90 origin-center whitespace-nowrap text-[9px] tracking-[0.3em] font-bold text-primary-text/40 py-2">
          WORK
        </span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/80 shadow-[0_0_8px_#fa6400]" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 relative z-20">
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="flex flex-col items-start text-left mb-14 max-w-3xl select-none"
        >
          {/* Monospace Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0d1014]/80 backdrop-blur-sm border border-brand-accent/30 rounded text-[10px] font-mono tracking-[0.2em] text-brand-accent mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
            03 / SELECTED PROJECTS
          </div>

          {/* Large Headline */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-primary-text leading-[1.05] mb-6 uppercase">
            FEATURED WORK
          </h2>

          {/* Supporting Description */}
          <p className="text-sm md:text-base text-secondary-text leading-relaxed">
            Drag left or right to swipe through projects. Click inspect to run system diagnostics and view full details.
          </p>
        </motion.div>

        {/* 3D Draggable Stack Card Container */}
        <div className="relative w-full max-w-xl md:max-w-2xl h-[470px] md:h-[490px] mx-auto flex items-center justify-center select-none z-20">
          <AnimatePresence mode="popLayout">
            {getVisibleCards().map(({ project, depth, indexInList }) => {
              const isTop = depth === 0;

              return (
                <motion.div
                  key={project.id}
                  drag={isTop ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.65}
                  onDragEnd={(e, info) => {
                    const swipeThreshold = 120;
                    if (isTop) {
                      if (info.offset.x > swipeThreshold) {
                        // Swipe Right
                        handleNext();
                      } else if (info.offset.x < -swipeThreshold) {
                        // Swipe Left
                        handleNext();
                      }
                    }
                  }}
                  animate={{
                    scale: isTop ? 1 : 1 - depth * 0.05,
                    y: isTop ? 0 : -depth * 18,
                    zIndex: 30 - depth * 10,
                    opacity: isTop ? 1 : 0.8 - depth * 0.25,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30
                  }}
                  className={`absolute w-full h-full bg-[#0d1014] border border-white/10 rounded-xl p-6 md:p-8 flex flex-col justify-between shadow-[0_15px_35px_rgba(0,0,0,0.6)] ${
                    isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
                  }`}
                  style={{
                    touchAction: "none"
                  }}
                >
                  {/* Card Header Telemetry */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-3">
                    <span className="font-mono text-[10px] text-[#35D07F] font-bold">
                      [ NODE // 0{indexInList + 1}_{project.id.toUpperCase()} ]
                    </span>
                    <div className="flex items-center gap-1.5 font-mono text-[9px] text-secondary-text/40">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#35D07F] animate-pulse" />
                      <span>SYS: NOMINAL</span>
                    </div>
                  </div>

                  {/* Card Central Title block */}
                  <div className="flex-1 flex flex-col justify-center text-left py-4">
                    {/* Achievement context */}
                    <div className="flex items-center gap-2 mb-2">
                      <Trophy className="w-3.5 h-3.5 text-brand-accent/60" />
                      <span className="font-mono text-[10px] text-brand-accent tracking-widest font-bold uppercase">
                        {project.contextLabel}
                      </span>
                    </div>

                    {/* Main Title */}
                    <h3 className="text-3xl sm:text-4xl font-black text-primary-text tracking-tighter uppercase leading-[0.95]">
                      {project.name}
                    </h3>
                    <p className="text-sm font-semibold italic text-brand-accent/90 mt-1">
                      &ldquo;{project.tagline}&rdquo;
                    </p>

                    {/* Short summary */}
                    <p className="text-xs sm:text-sm text-secondary-text/75 leading-relaxed mt-4 line-clamp-3">
                      {project.shortDesc}
                    </p>

                    {/* Main Tags on Card Face */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.techStack.slice(0, 3).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 bg-[#11151a]/85 border border-white/5 rounded text-[9.5px] font-mono text-secondary-text/80 uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 3 && (
                        <span className="px-2.5 py-1 bg-transparent border border-dashed border-white/10 rounded text-[9.5px] font-mono text-secondary-text/30">
                          +{project.techStack.length - 3} MORE
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Footer controls */}
                  <div className="border-t border-white/5 pt-4 flex items-center justify-between">
                    {/* Gateway anchors */}
                    <div className="flex items-center gap-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-mono font-bold text-secondary-text/50 hover:text-primary-text transition-colors cursor-pointer select-none"
                      >
                        <GithubIcon className="w-4 h-4" />
                        <span>CODE</span>
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs font-mono font-bold text-secondary-text/50 hover:text-primary-text transition-colors cursor-pointer select-none"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>DEMO</span>
                        </a>
                      )}
                    </div>

                    {/* Inspect button */}
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex items-center gap-1.5 py-2 px-4 bg-brand-accent/[0.08] hover:bg-brand-accent border border-brand-accent/40 text-brand-accent hover:text-white rounded-lg font-mono font-bold text-[10.5px] tracking-wide transition-all duration-300 cursor-pointer select-none"
                    >
                      <Terminal className="w-3 h-3" />
                      <span>$ inspect</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Tactile Control Rack Panel at the bottom */}
        <div className="mt-8 flex items-center justify-center gap-6 relative z-30 select-none">
          <button
            onClick={handlePrev}
            className="flex items-center gap-1.5 py-2.5 px-4 bg-[#0d1014]/80 border border-white/5 rounded-lg font-mono text-[10.5px] font-bold text-secondary-text/60 hover:text-primary-text hover:border-white/20 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>PREV_NODE</span>
          </button>

          <span className="font-mono text-xs font-bold text-brand-accent tracking-widest px-3 py-1 bg-brand-accent/5 border border-brand-accent/20 rounded">
            NODE 0{currentIndex + 1} / 0{PROJECTS.length}
          </span>

          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 py-2.5 px-4 bg-[#0d1014]/80 border border-white/5 rounded-lg font-mono text-[10.5px] font-bold text-secondary-text/60 hover:text-primary-text hover:border-white/20 transition-all cursor-pointer"
          >
            <span>NEXT_NODE</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Signature Closing Line */}
        <div className="mt-16 text-center select-none">
          <span className="font-mono text-[9px] text-secondary-text/40 tracking-[0.3em] uppercase">
            Proof of work over proof of concept.
          </span>
        </div>
      </div>

      {/* Fullscreen Diagnostic Inspector Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080a0d]/90 backdrop-blur-md"
          >
            {/* Modal backdrop click closer */}
            <div
              className="absolute inset-0 cursor-zoom-out"
              onClick={() => setSelectedProject(null)}
            />

            {/* Terminal window container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
              className="relative w-full max-w-4xl bg-[#0d1014] border border-white/10 rounded-xl overflow-hidden flex flex-col max-h-[85vh] shadow-[0_20px_50px_rgba(0,0,0,0.7)] z-10"
            >
              {/* Header bar */}
              <div className="flex items-center justify-between bg-[#080a0d] border-b border-white/10 px-5 py-3.5 select-none">
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <span className="text-[#35D07F] font-bold animate-pulse">●</span>
                  <span className="text-[#35D07F] font-bold">
                    $ inspect --node {selectedProject.id}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-secondary-text/30 font-mono text-[9px] hidden sm:block">
                    [ COMPILER: OK ]
                  </span>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="flex items-center gap-1 py-1 px-2.5 bg-white/5 hover:bg-brand-accent/20 border border-white/10 hover:border-brand-accent/40 rounded-lg text-[10px] font-mono text-secondary-text hover:text-brand-accent transition-all cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>CLOSE</span>
                  </button>
                </div>
              </div>

              {/* Scrollable details body */}
              <div className="overflow-y-auto p-6 md:p-8 flex flex-col lg:flex-row gap-8 scrollbar-none">
                {/* Left primary details pane */}
                <div className="flex-1 flex flex-col gap-6 text-left">
                  {/* Context and Title */}
                  <div>
                    <span className="text-[10.5px] font-mono text-brand-accent font-bold tracking-widest uppercase">
                      {"//"} {selectedProject.contextLabel}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-extrabold text-primary-text tracking-tight uppercase mt-2">
                      {selectedProject.name}
                    </h3>
                    <p className="text-base font-semibold text-secondary-text/80 italic mt-1 leading-relaxed">
                      &ldquo;{selectedProject.tagline}&rdquo;
                    </p>
                  </div>

                  {/* Summary */}
                  <div>
                    <h4 className="font-mono text-[10px] text-secondary-text/40 tracking-widest uppercase mb-3 border-b border-white/5 pb-1 select-none">
                      01 // SYSTEM SPECIFICATION
                    </h4>
                    <p className="text-sm md:text-base text-secondary-text leading-relaxed whitespace-pre-line font-medium">
                      {selectedProject.detailedDesc}
                    </p>
                  </div>

                  {/* Core capabilities list */}
                  <div>
                    <h4 className="font-mono text-[10px] text-secondary-text/40 tracking-widest uppercase mb-3 border-b border-white/5 pb-1 select-none">
                      02 // MODULE CAPABILITIES
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs md:text-sm text-secondary-text/85">
                      {selectedProject.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-brand-accent font-bold font-mono select-none">
                            ↳
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right side dependency stack and portals panel */}
                <div className="w-full lg:w-72 flex flex-col gap-6 text-left lg:border-l lg:border-white/5 lg:pl-8">
                  {/* Tech stack tags */}
                  <div>
                    <h4 className="font-mono text-[10px] text-secondary-text/40 tracking-widest uppercase mb-3 border-b border-white/5 pb-1 select-none">
                      DEPENDENCY_TREE
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-[#11151a]/80 border border-white/5 rounded text-[10px] font-mono text-secondary-text/85 uppercase select-none hover:bg-brand-accent/20 hover:border-brand-accent/40 hover:text-brand-accent hover:shadow-[0_0_10px_rgba(250,100,0,0.4)] hover:scale-105 transition-all duration-300 cursor-default"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Gateway direct buttons */}
                  <div>
                    <h4 className="font-mono text-[10px] text-secondary-text/40 tracking-widest uppercase mb-3 border-b border-white/5 pb-1 select-none">
                      GATEWAY_PORTALS
                    </h4>
                    <div className="flex flex-col gap-2.5 font-mono text-xs">
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-3 bg-[#11151a]/50 border border-white/10 hover:border-brand-accent/40 rounded-lg text-secondary-text hover:text-primary-text transition-all"
                      >
                        <span className="flex items-center gap-2">
                          <GithubIcon className="w-4 h-4" />
                          <span>REPOS_SRC</span>
                        </span>
                        <span className="text-[10px] opacity-40">→</span>
                      </a>
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 bg-[#11151a]/50 border border-white/10 hover:border-brand-accent/40 rounded-lg text-secondary-text hover:text-primary-text transition-all"
                        >
                          <span className="flex items-center gap-2">
                            <ExternalLink className="w-4 h-4" />
                            <span>LIVE_DEPLOY</span>
                          </span>
                          <span className="text-[10px] opacity-40">→</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* System environment data */}
                  <div className="bg-[#080a0d]/50 border border-white/5 rounded p-4.5 font-mono text-[10px] text-secondary-text/40 flex flex-col gap-1.5 select-none">
                    <span>HOST: EDGE_SERVER</span>
                    <span>ENV: PRODUCTION_NODE</span>
                    <span>LOG_STATUS: NOMINAL</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

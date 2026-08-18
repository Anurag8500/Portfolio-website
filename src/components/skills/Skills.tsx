"use client";

import { useState, ElementType } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Code,
  Code2,
  Cpu,
  Layers,
  Server,
  Layout,
  Palette,
  Link2,
  KeyRound,
  Coins,
  Lock,
  FileText,
  Globe,
  Settings,
  Wallet,
  Brain,
  Bot,
  Workflow,
  Search,
  Database,
  Table,
  GitBranch,
  Cloud,
  Radio,
  Brackets,
  Binary,
  Package,
  Wrench,
  Compass,
  Smile,
  Shield,
  Activity,
  Boxes,
  Bookmark,
  Network,
} from "lucide-react";



interface SkillItem {
  name: string;
  meta: string;
  icon: ElementType;
}

interface SkillCategory {
  id: string;
  num: string;
  label: string;
  cmd: string;
  isExplore?: boolean;
  desc?: string;
  skills: SkillItem[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    num: "01",
    label: "LANGUAGES",
    cmd: "cat /skills/languages",
    desc: "The foundation of everything I build.",
    skills: [
      { name: "C", meta: "SYSTEM_LANGUAGE", icon: Brackets },
      { name: "C++", meta: "SYSTEM_LANGUAGE", icon: Brackets },
      { name: "Python", meta: "APPLICATION_LANGUAGE", icon: Code },
      { name: "Java", meta: "SYSTEM_LANGUAGE", icon: Binary },
      { name: "JavaScript", meta: "SCRIPTING_LANGUAGE", icon: Code2 },
      { name: "TypeScript", meta: "APPLICATION_LANGUAGE", icon: Code2 },
      { name: "Rust", meta: "ON_CHAIN_LANGUAGE", icon: Cpu },
      { name: "Solidity", meta: "SMART_CONTRACT_LANGUAGE", icon: Lock },
    ],
  },
  {
    id: "fullstack",
    num: "02",
    label: "FULLSTACK",
    cmd: "cat /skills/fullstack",
    desc: "Building seamless end-to-end apps.",
    skills: [
      { name: "React.js", meta: "UI_LIBRARY", icon: Layers },
      { name: "Next.js", meta: "WEB_FRAMEWORK", icon: Layers },
      { name: "Node.js", meta: "SERVER_RUNTIME", icon: Server },
      { name: "Express.js", meta: "API_FRAMEWORK", icon: Server },
      { name: "HTML5", meta: "MARKUP_LANGUAGE", icon: Layout },
      { name: "CSS3", meta: "STYLING_ENGINE", icon: Palette },
      { name: "Tailwind CSS", meta: "CSS_FRAMEWORK", icon: Palette },
      { name: "REST APIs", meta: "DATA_INTERFACE", icon: Link2 },
      { name: "OAuth 2.0", meta: "AUTH_PROTOCOL", icon: KeyRound },
    ],
  },
  {
    id: "blockchain",
    num: "03",
    label: "BLOCKCHAIN",
    cmd: "cat /skills/blockchain",
    desc: "Building on-chain and decentralized systems.",
    skills: [
      { name: "Stellar", meta: "L1_LEDGER", icon: Coins },
      { name: "Soroban", meta: "WASM_SMART_CONTRACTS", icon: Compass },
      { name: "Smart Contracts", meta: "ON_CHAIN_LOGIC", icon: FileText },
      { name: "Solidity", meta: "EVM_ENGINE", icon: Lock },
      { name: "Rust", meta: "WASM_ENGINE", icon: Cpu },
      { name: "Web3", meta: "DECENTRALIZED_CLIENT", icon: Globe },
      { name: "Hardhat", meta: "DEVELOPMENT_ENVIRONMENT", icon: Wrench },
      { name: "Ethers.js", meta: "LEDGER_CLIENT", icon: Settings },
      { name: "Wallet Integration", meta: "CLIENT_SIGNER", icon: Wallet },
    ],
  },
  {
    id: "ml",
    num: "04",
    label: "ML",
    cmd: "cat /skills/ml",
    desc: "Building intelligent and data-driven solutions.",
    skills: [
      { name: "Python", meta: "COMPUTATION_LANGUAGE", icon: Code },
      { name: "Machine Learning", meta: "STATISTICAL_ENGINE", icon: Brain },
      { name: "AI Systems", meta: "INTELLIGENT_COMPOSER", icon: Bot },
      { name: "Deep Learning", meta: "NEURAL_NETWORKS", icon: Network },
      { name: "LLMs", meta: "LARGE_LANGUAGE_MODELS", icon: Bot },
      { name: "AI Agents", meta: "AUTONOMOUS_ENTITIES", icon: Bot },
      { name: "LangChain", meta: "ORCHESTRATION_FRAMEWORK", icon: Workflow },
      { name: "LlamaIndex", meta: "DATA_CONNECTORS", icon: Workflow },
      { name: "Retrieval-Augmented Generation (RAG)", meta: "KNOWLEDGE_RETRIEVAL", icon: Search },
      { name: "Hugging Face", meta: "MODEL_HUB", icon: Smile },
    ],
  },
  {
    id: "databases",
    num: "05",
    label: "DATA & DATABASES",
    cmd: "cat /skills/databases",
    desc: "Storing, querying and managing data.",
    skills: [
      { name: "MongoDB", meta: "DOCUMENT_STORE", icon: Database },
      { name: "PostgreSQL", meta: "RELATIONAL_SQL_DB", icon: Table },
      { name: "Prisma ORM", meta: "DATA_MAPPING_LAYER", icon: Brackets },
    ],
  },
  {
    id: "infrastructure",
    num: "06",
    label: "TOOLS & INFRASTRUCTURE",
    cmd: "cat /skills/infrastructure",
    desc: "Dev tools, cloud and deployment.",
    skills: [
      { name: "Git", meta: "VERSION_CONTROL", icon: GitBranch },
      { name: "GitHub", meta: "COLLABORATION_PLATFORM", icon: GitBranch },
      { name: "Docker", meta: "CONTAINER_RUNTIME", icon: Package },
      { name: "Vercel", meta: "EDGE_DEPLOYMENT", icon: Cloud },
      { name: "Cloudinary", meta: "ASSET_MANAGEMENT", icon: Cloud },
      { name: "Socket.IO", meta: "REALTIME_SOCKET_SERVER", icon: Radio },
    ],
  },
  {
    id: "exploring",
    num: "07",
    label: "ALWAYS EXPLORING",
    cmd: "cat /skills/exploring",
    isExplore: true,
    desc: "These are areas I'm actively developing, not necessarily presented as established technologies.",
    skills: [
      { name: "Advanced DSA", meta: "ALGORITHMS_DATA_STRUCTURES", icon: Activity },
      { name: "System Design", meta: "LARGE_SCALE_ARCHITECTURES", icon: Boxes },
      { name: "Smart Contract Security", meta: "VULNERABILITY_AUDITING", icon: Shield },
      { name: "Scalable Architecture", meta: "DISTRIBUTED_COMPUTE", icon: Network },
      { name: "AI × Web3", meta: "DECENTRALIZED_INTELLIGENCE", icon: Coins },
      { name: "Product Thinking", meta: "USER_PRODUCT_DEVELOPMENT", icon: Bookmark },
    ],
  },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>("languages");
  const shouldReduceMotion = useReducedMotion();

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeTab) || SKILL_CATEGORIES[0];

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
      id="skills"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-24 overflow-hidden bg-[#080a0d] border-t border-white/5 z-10"
    >
      {/* Side Section Indicator (Desktop Only) */}
      <div className="absolute left-6 xl:left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-6 text-secondary-text/30 font-mono text-xs pointer-events-none select-none">
        <span className="text-brand-accent font-bold tracking-widest">03</span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="rotate-90 origin-center whitespace-nowrap text-[9px] tracking-[0.3em] font-bold text-primary-text/40 py-2">
          SKILLS
        </span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/80 shadow-[0_0_8px_#fa6400]" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-8 relative z-20">
        {/* Header Block */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-start text-left mb-12 max-w-3xl"
        >
          {/* Monospace Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 bg-[#0d1014]/80 backdrop-blur-sm border border-brand-accent/30 rounded text-[10px] font-mono tracking-[0.2em] text-brand-accent mb-6 select-none"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
            02 / WHAT I BUILD WITH
          </motion.div>

          {/* Large Headline */}
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-primary-text leading-[1.05] mb-6 uppercase select-none"
          >
            TECHNICAL SKILLS
          </motion.h2>

          {/* Supporting Description */}
          <motion.p
            variants={itemVariants}
            className="text-sm md:text-base text-secondary-text leading-relaxed select-none"
          >
            A curated stack of technologies I use to build decentralized
            systems, intelligent applications, and end-to-end products.
          </motion.p>
        </motion.div>

        {/* Dashboard Console Explorer layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12"
        >
          {/* Left Column Pane: Nodes Category Selector Index */}
          <motion.div
            variants={itemVariants}
            className="col-span-1 lg:col-span-4 flex flex-col gap-2 w-full lg:sticky lg:top-24 z-20"
          >
            <span className="font-mono text-[9px] tracking-widest text-secondary-text/30 uppercase mb-2 select-none">
              $ index --nodes
            </span>

            {/* Scrollable list wrapper for smaller screens, vertical list for desktop */}
            <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 pb-3 lg:pb-0 scrollbar-none">
              {SKILL_CATEGORIES.map((cat) => {
                const isActive = activeTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    onMouseEnter={() => setActiveTab(cat.id)}
                    className={`flex-shrink-0 font-mono text-[11px] font-bold tracking-wider text-left py-3.5 px-4 rounded border transition-all duration-300 relative flex items-center justify-between gap-6 cursor-pointer select-none outline-none ${
                      isActive
                        ? "bg-brand-accent/[0.03] border-brand-accent/40 text-brand-accent"
                        : "bg-[#0d1014]/40 border-white/5 text-secondary-text/70 hover:border-white/20 hover:text-primary-text"
                    }`}
                  >
                    {/* Active tab sliding highlight */}
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute inset-0 border border-brand-accent/40 rounded pointer-events-none"
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      />
                    )}

                    <div className="flex items-center gap-3">
                      <span className="opacity-40 text-[9px] font-bold">
                        {isActive ? "[ > ]" : "[   ]"}
                      </span>
                      <span>
                        {cat.num} {"//"} {cat.label}
                      </span>
                    </div>

                    <span
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        isActive
                          ? "bg-brand-accent animate-pulse"
                          : "bg-white/10"
                      } hidden lg:block`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column Pane: Active Node Inspector Output */}
          <motion.div
            variants={itemVariants}
            className="col-span-1 lg:col-span-8 w-full border border-white/10 bg-[#0d1014]/30 rounded p-6 lg:h-[530px] flex flex-col gap-4 select-none relative"
          >
            {/* Inspector Terminal Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-2 font-mono">
              <span className="text-[#35D07F] font-bold text-xs tracking-wide">
                $ {activeCategory.cmd}
              </span>
              <span className="text-secondary-text/30 text-[9px] uppercase tracking-widest hidden sm:block">
                [ STATUS: ACTIVE_NODE ]
              </span>
            </div>

            {/* Category summary description */}
            <p className="text-[11px] font-mono text-secondary-text/60 uppercase tracking-widest mb-2 leading-relaxed">
              {activeCategory.isExplore ? "// EXPLORATIVE CONCEPTS:" : "// MODULE SPECIFICATIONS:"} {activeCategory.desc}
            </p>

            {/* Dynamic Grid list of skills */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 overflow-y-auto max-h-[420px] scrollbar-none"
              >
                {activeCategory.skills.map((skill, idx) => {
                  const Icon = skill.icon || Code;
                  return (
                    <div
                      key={idx}
                      className={`p-4 border bg-[#0d1014]/50 rounded flex items-center gap-4 transition-all duration-300 group/card ${
                        activeCategory.isExplore
                          ? "border-white/5 hover:border-brand-accent/20 hover:bg-[#11151a]/30"
                          : "border-white/10 hover:border-brand-accent/30 hover:bg-[#11151a]/50 hover:translate-y-[-1px]"
                      }`}
                    >
                      {/* Icon circle wrapper */}
                      <div className={`flex-shrink-0 w-10 h-10 rounded border flex items-center justify-center transition-all ${
                        activeCategory.isExplore
                          ? "bg-transparent border-white/5 text-secondary-text/50 group-hover/card:text-brand-accent/80 group-hover/card:border-brand-accent/20"
                          : "bg-[#11151a] border-white/10 text-brand-accent/80 group-hover/card:text-brand-accent group-hover/card:border-brand-accent/30"
                      }`}>
                        <Icon className="w-5 h-5 opacity-80 group-hover/card:opacity-100 transition-all" />
                      </div>

                      {/* Text details */}
                      <div className="flex flex-col text-left">
                        <span className={`text-sm font-bold tracking-wide transition-colors ${
                          activeCategory.isExplore
                            ? "text-secondary-text group-hover/card:text-primary-text"
                            : "text-primary-text group-hover/card:text-brand-accent"
                        }`}>
                          {skill.name}
                        </span>
                        <span className="text-[9px] font-mono text-secondary-text/40 uppercase tracking-widest mt-0.5 group-hover/card:text-secondary-text/60 transition-colors">
                          [{skill.meta}]
                        </span>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Signature Closing Line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="mt-16 text-center select-none"
        >
          <span className="font-mono text-[9px] text-secondary-text/40 tracking-[0.3em] uppercase">
            The stack evolves. The fundamentals stay.
          </span>
        </motion.div>
      </div>
    </section>
  );
}

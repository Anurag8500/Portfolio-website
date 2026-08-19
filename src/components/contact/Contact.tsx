"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Copy, Check, ArrowRight, ExternalLink } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("anuragbardhan2710@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email address", err);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 overflow-hidden bg-[#080a0d] border-t border-white/5 z-10"
    >
      {/* Side Section Indicator (Desktop Only) */}
      <div className="absolute left-6 xl:left-10 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-6 text-secondary-text/30 font-mono text-xs pointer-events-none select-none">
        <span className="text-brand-accent font-bold tracking-widest">06</span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="rotate-90 origin-center whitespace-nowrap text-[9px] tracking-[0.3em] font-bold text-primary-text/40 py-2">
          CONTACT
        </span>
        <div className="h-10 w-[1px] bg-white/10" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/80 shadow-[0_0_8px_#fa6400]" />
      </div>

      {/* Main Grid Content */}
      <div className="w-full max-w-5xl mx-auto px-6 md:px-8 flex-grow flex items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 w-full items-start"
        >
          {/* Left Column: Heading and Email Channels */}
          <div className="lg:col-span-7 flex flex-col items-start text-left select-none">
            {/* Monospace Section Title */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1 bg-[#0d1014]/80 backdrop-blur-sm border border-brand-accent/30 rounded text-[10px] font-mono tracking-[0.2em] text-brand-accent mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
              05 / COMMS DIRECTORY
            </motion.div>

            {/* Large Section Heading */}
            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-primary-text leading-[1.05] mb-6 uppercase"
            >
              LET’S CONNECT
            </motion.h2>

            {/* Intro text */}
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base text-secondary-text leading-relaxed mb-8 max-w-lg"
            >
              Have an idea, a project, or just want to talk tech? I’m always open to interesting conversations and new things to build.
            </motion.p>

            {/* Primary Email CTA Segment */}
            <motion.div
              variants={itemVariants}
              className="w-full max-w-lg p-5 bg-[#0d1014]/40 border border-white/5 rounded-xl text-left relative overflow-hidden group hover:border-brand-accent/30 transition-all duration-300"
            >
              {/* Corner accent brackets */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/10 group-hover:border-brand-accent/30 transition-colors" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/10 group-hover:border-brand-accent/30 transition-colors" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/10 group-hover:border-brand-accent/30 transition-colors" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/10 group-hover:border-brand-accent/30 transition-colors" />

              <div className="font-mono text-[9px] text-secondary-text/30 tracking-widest uppercase mb-3 select-none">
                PRIMARY_EMAIL_CHANNEL
              </div>

              {/* Email link and Copy interaction */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-white/5">
                <span className="font-mono text-sm sm:text-base text-primary-text tracking-wide break-all">
                  anuragbardhan2710@gmail.com
                </span>

                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-2.5 py-1 bg-[#11151a] hover:bg-brand-accent/10 border border-white/5 hover:border-brand-accent/30 rounded font-mono text-[10px] text-secondary-text hover:text-brand-accent transition-all select-none cursor-pointer self-start sm:self-auto"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#35D07F]" />
                      <span className="text-[#35D07F] font-bold">COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>

              {/* Mailto Direct Link Action */}
              <a
                href="mailto:anuragbardhan2710@gmail.com"
                className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 bg-brand-accent text-[#080a0d] font-mono text-xs font-bold rounded-lg hover:bg-brand-accent/90 transition-all select-none group/btn shadow-[0_0_12px_rgba(250,100,0,0.25)]"
              >
                <Mail className="w-4 h-4" />
                <span>SEND AN EMAIL</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform" />
              </a>
            </motion.div>

            {/* Availability / Collaboration Line */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex items-start gap-2.5 max-w-md font-mono text-[10px] text-secondary-text/60 leading-relaxed uppercase"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#35D07F] mt-1 shrink-0 animate-pulse" />
              <span>Open to interesting projects, collaborations, hackathons, and conversations.</span>
            </motion.div>
          </div>

          {/* Right Column: Online registries & Location */}
          <div className="lg:col-span-5 flex flex-col gap-10 select-none">
            {/* Location block */}
            <motion.div variants={itemVariants} className="text-left">
              <div className="font-mono text-[10px] text-secondary-text/30 tracking-widest uppercase mb-3">
                {"// SYSTEM_COORDINATES"}
              </div>
              <div className="flex items-center gap-2 font-mono text-sm text-primary-text font-bold uppercase">
                <MapPin className="w-4 h-4 text-brand-accent" />
                <span>Based in : Kolkata, India</span>
              </div>
            </motion.div>

            {/* Social directories list */}
            <motion.div variants={itemVariants} className="text-left">
              <div className="font-mono text-[10px] text-secondary-text/30 tracking-widest uppercase mb-4">
                {"// FIND_ME_ONLINE"}
              </div>

              <div className="flex flex-col gap-3">
                {/* GitHub link */}
                <a
                  href="https://github.com/Anurag8500"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-[#0d1014]/30 border border-white/5 hover:border-brand-accent/30 rounded-lg group transition-all select-none"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="w-4.5 h-4.5 text-secondary-text group-hover:text-brand-accent transition-colors" />
                    <div className="flex flex-col">
                      <span className="font-mono text-[10px] text-secondary-text/40 font-bold uppercase">GitHub</span>
                      <span className="font-mono text-xs text-primary-text group-hover:text-brand-accent transition-colors">
                        github.com/Anurag8500
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-secondary-text/20 group-hover:text-brand-accent/50 transition-colors" />
                </a>

                {/* LinkedIn link */}
                <a
                  href="https://linkedin.com/in/anurag-bardhan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-[#0d1014]/30 border border-white/5 hover:border-brand-accent/30 rounded-lg group transition-all select-none"
                >
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="w-4.5 h-4.5 text-secondary-text group-hover:text-brand-accent transition-colors" />
                    <div className="flex flex-col">
                      <span className="font-mono text-[10px] text-secondary-text/40 font-bold uppercase">LinkedIn</span>
                      <span className="font-mono text-xs text-primary-text group-hover:text-brand-accent transition-colors">
                        linkedin.com/in/anurag-bardhan/
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-secondary-text/20 group-hover:text-brand-accent/50 transition-colors" />
                </a>

                {/* X link */}
                <a
                  href="https://x.com/Anuragg2710"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-[#0d1014]/30 border border-white/5 hover:border-brand-accent/30 rounded-lg group transition-all select-none"
                >
                  <div className="flex items-center gap-3">
                    <XIcon className="w-4.5 h-4.5 text-secondary-text group-hover:text-brand-accent transition-colors" />
                    <div className="flex flex-col">
                      <span className="font-mono text-[10px] text-secondary-text/40 font-bold uppercase">Twitter / X</span>
                      <span className="font-mono text-xs text-primary-text group-hover:text-brand-accent transition-colors">
                        x.com/Anuragg2710
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-secondary-text/20 group-hover:text-brand-accent/50 transition-colors" />
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Signature and Footer Section */}
      <div className="w-full max-w-5xl mx-auto px-6 md:px-8 mt-16 pt-8 border-t border-white/5 flex flex-col items-center">
        {/* Personal Signature logo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 select-none"
        >
          <span className="block font-black text-2xl sm:text-3xl tracking-[0.4em] text-primary-text/15 uppercase">
            BUILT TO BUILD.
          </span>
        </motion.div>

        {/* Muted Minimal Footer Rows */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[9px] text-secondary-text/30 select-none tracking-widest uppercase">
          <div className="flex items-center gap-1.5">
            <span>ANURAG BARDHAN</span>
            <span>{"//"}</span>
            <span>© 2026 ALL RIGHTS RESERVED</span>
          </div>

          <div className="flex items-center gap-1">
            <span>BUILT WITH NEXT.JS</span>
            <span>·</span>
            <span>REACT</span>
            <span>·</span>
            <span>☕</span>
          </div>
        </div>
      </div>
    </section>
  );
}

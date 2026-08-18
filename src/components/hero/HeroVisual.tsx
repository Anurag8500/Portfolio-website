"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import HeroStatus from "./HeroStatus";

export default function HeroVisual() {
  const [imageError, setImageError] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Limit effect to desktop size
      if (window.innerWidth < 1024) return;

      const { clientX, clientY } = e;
      // Calculate offset from center (extremely subtle shift, max ~5px)
      const x = (clientX - window.innerWidth / 2) * 0.005;
      const y = (clientY - window.innerHeight / 2) * 0.005;
      setMousePosition({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [shouldReduceMotion]);

  // Motion coordinates depending on preferences and screen sizes
  const animateX = shouldReduceMotion ? 0 : mousePosition.x;
  const animateY = shouldReduceMotion ? 0 : mousePosition.y;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut", delay: 0.15 }}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Subtle Orange Ambient Glow centered on the right side of the screen */}
      <div className="absolute top-1/2 right-[-10vw] -translate-y-1/2 w-[75vw] h-[75vw] max-w-[900px] bg-[radial-gradient(circle,rgba(250,100,0,0.12)_0%,transparent_70%)] filter blur-3xl pointer-events-none z-0" />

      {/* Floating Animated Wrapper */}
      <motion.div
        animate={{
          x: animateX,
          y: animateY,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="absolute inset-0 w-full h-full"
      >
        {/* Continuous ambient pulse animation */}
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  y: [0, -4, 0],
                }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Main Visual Image or SVG Fallback */}
          {!imageError ? (
            <div
              className="absolute inset-0 w-full h-full opacity-50 lg:opacity-70 transition-opacity"
              style={{
                // Elliptical gradient fading to transparent on the Left, Top, and Bottom
                maskImage: "radial-gradient(circle at 85% 50%, rgba(0, 0, 0, 1) 20%, rgba(0, 0, 0, 0) 80%)",
                WebkitMaskImage: "radial-gradient(circle at 85% 50%, rgba(0, 0, 0, 1) 20%, rgba(0, 0, 0, 0) 80%)",
                mixBlendMode: "screen",
              }}
            >
              <Image
                src="/images/hero-blockchain.png"
                alt="Futuristic Blockchain Network Infrastructure Background"
                fill
                priority
                sizes="100vw"
                className="object-cover object-right"
                onError={() => setImageError(true)}
              />
            </div>
          ) : (
            <div className="absolute w-[90vw] lg:w-[45vw] h-[70vh] right-0 top-1/2 -translate-y-1/2 flex items-center justify-center p-4">
              <svg
                className="w-full h-full opacity-60"
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <radialGradient id="fallbackGlow" cx="50%" cy="50%" r="45%">
                    <stop offset="0%" stopColor="#fa6400" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#fa6400" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="200" cy="200" r="150" fill="url(#fallbackGlow)" />

                {/* Outer interconnected lines */}
                <line
                  x1="120"
                  y1="120"
                  x2="200"
                  y2="70"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1.5"
                />
                <line
                  x1="200"
                  y1="70"
                  x2="280"
                  y2="120"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1.5"
                />
                <line
                  x1="280"
                  y1="120"
                  x2="280"
                  y2="280"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1.5"
                />
                <line
                  x1="280"
                  y1="280"
                  x2="200"
                  y2="330"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1.5"
                />
                <line
                  x1="200"
                  y1="330"
                  x2="120"
                  y2="280"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1.5"
                />
                <line
                  x1="120"
                  y1="280"
                  x2="120"
                  y2="120"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1.5"
                />

                {/* Star-like inner lines */}
                <line
                  x1="120"
                  y1="120"
                  x2="200"
                  y2="200"
                  stroke="rgba(250,100,0,0.15)"
                  strokeWidth="1.5"
                />
                <line
                  x1="280"
                  y1="120"
                  x2="200"
                  y2="200"
                  stroke="rgba(250,100,0,0.15)"
                  strokeWidth="1.5"
                />
                <line
                  x1="280"
                  y1="280"
                  x2="200"
                  y2="200"
                  stroke="rgba(250,100,0,0.15)"
                  strokeWidth="1.5"
                />
                <line
                  x1="120"
                  y1="280"
                  x2="200"
                  y2="200"
                  stroke="rgba(250,100,0,0.15)"
                  strokeWidth="1.5"
                />
                <line
                  x1="200"
                  y1="70"
                  x2="200"
                  y2="200"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                  strokeDasharray="4"
                />
                <line
                  x1="200"
                  y1="330"
                  x2="200"
                  y2="200"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                  strokeDasharray="4"
                />

                {/* Nodes */}
                <circle
                  cx="120"
                  cy="120"
                  r="5"
                  fill="#080a0d"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="200"
                  cy="70"
                  r="5"
                  fill="#080a0d"
                  stroke="#fa6400"
                  strokeWidth="1.5"
                />
                <circle
                  cx="280"
                  cy="120"
                  r="5"
                  fill="#080a0d"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="280"
                  cy="280"
                  r="5"
                  fill="#080a0d"
                  stroke="#fa6400"
                  strokeWidth="1.5"
                />
                <circle
                  cx="200"
                  cy="330"
                  r="5"
                  fill="#080a0d"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="120"
                  cy="280"
                  r="5"
                  fill="#080a0d"
                  stroke="#fa6400"
                  strokeWidth="1.5"
                />

                {/* Central Block */}
                <rect
                  x="188"
                  y="188"
                  width="24"
                  height="24"
                  rx="4"
                  fill="#0d1014"
                  stroke="#fa6400"
                  strokeWidth="2"
                />
                <rect
                  x="193"
                  y="193"
                  width="14"
                  height="14"
                  rx="2"
                  fill="#fa6400"
                  className="animate-pulse"
                />
              </svg>
            </div>
          )}
        </motion.div>
      </motion.div>

      {/* Floating System Status Card Overlay (Bottom Right position) */}
      <div className="absolute bottom-[8%] right-[8%] xl:right-[12%] z-10 md:block hidden pointer-events-auto">
        <HeroStatus />
      </div>
    </motion.div>
  );
}

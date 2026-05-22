"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Anton, Inter } from "next/font/google";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const capabilities = [
  "ATS SYSTEMS",
  "RAG WORKFLOWS",
  "AI AUTOMATION",
  "REACT ENGINEERING",
  "AZURE AI",
  "MONGODB",
];

const DecorationGrid = () => {
  return (
    <div className="absolute top-12 right-12 z-0 pointer-events-none hidden md:block">
      <svg width="60" height="60" viewBox="0 0 60 60">
        {/* Base Grid */}
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 4 }).map((_, col) => (
            <g key={`dec-${row}-${col}`}>
              <path
                d={`M${col * 15 + 2} ${row * 15 + 2} L${col * 15 + 13} ${row * 15 + 13}`}
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="1"
              />
              <path
                d={`M${col * 15 + 2} ${row * 15 + 13} L${col * 15 + 13} ${row * 15 + 2}`}
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="1"
              />
            </g>
          ))
        )}
        
        {/* Animated Highlights */}
        <motion.g
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.3, 1], repeatDelay: 0.5 }}
        >
          {/* Crosses flashing */}
          <path d="M 17 17 L 28 28 M 17 28 L 28 17" stroke="white" strokeWidth="1.5" />
          <path d="M 47 47 L 58 58 M 47 58 L 58 47" stroke="white" strokeWidth="1.5" />
        </motion.g>
        <motion.g
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.3, 1], repeatDelay: 0.5, delay: 0.3 }}
        >
          <path d="M 32 17 L 43 28 M 32 28 L 43 17" stroke="white" strokeWidth="1.5" />
          <path d="M 17 32 L 28 43 M 17 43 L 28 32" stroke="white" strokeWidth="1.5" />
        </motion.g>
      </svg>
    </div>
  );
};

export default function Experience() {
  return (
    <section
      id="experience"
      className={`
        ${anton.variable}
        ${inter.variable}
        relative
        overflow-hidden
        bg-[#0d0d0d]
        text-white
      `}
    >
      {/* GLOBAL NOISE OVERLAY */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] mix-blend-soft-light">
        <div className="h-full w-full bg-[url('/noise.jpg')]" />
      </div>

      {/* GRID SYSTEM */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden md:block">
        {/* Vertical */}
        <div className="absolute left-1/4 top-0 h-full w-px bg-white/5" />
        <div className="absolute left-2/4 top-0 h-full w-px bg-white/5" />
        <div className="absolute left-3/4 top-0 h-full w-px bg-white/5" />

        {/* Horizontal */}
        <div className="absolute top-1/4 left-0 h-px w-full bg-white/5" />
        <div className="absolute top-2/4 left-0 h-px w-full bg-white/5" />
        <div className="absolute top-3/4 left-0 h-px w-full bg-white/5" />

        {/* Intersections */}
        {[1, 2, 3].map((x) =>
          [1, 2, 3].map((y) => (
            <Plus
              key={`${x}-${y}`}
              className="absolute text-white/20 w-3 h-3 -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${(x / 4) * 100}%`,
                top: `${(y / 4) * 100}%`,
              }}
            />
          ))
        )}
      </div>

      {/* SECTION WRAPPER */}
      <div className="relative border-y border-white/10 px-6 py-24 md:px-12 md:py-32 max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        <DecorationGrid />

        {/* LEFT COLUMN: TITLE & COMPANY */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="flex flex-col lg:w-5/12"
        >
          {/* LABEL */}
          <div
            className="
              relative
              mb-8
              w-fit
              border
              border-white/20
              px-4
              py-2
              text-[10px]
              tracking-[0.35em]
              font-mono
              font-light
              backdrop-blur-md
              bg-black/60
              text-white
              uppercase
            "
          >
            <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none bg-[url('/noise.jpg')]" />
            <div className="absolute -top-[1px] -left-[1px] w-2 h-2 border-t-2 border-l-2 border-white" />
            <div className="absolute -top-[1px] -right-[1px] w-2 h-2 border-t-2 border-r-2 border-white" />
            <div className="absolute -bottom-[1px] -left-[1px] w-2 h-2 border-b-2 border-l-2 border-white" />
            <div className="absolute -bottom-[1px] -right-[1px] w-2 h-2 border-b-2 border-r-2 border-white" />
            <span className="relative z-10">EXPERIENCE</span>
          </div>

          {/* HUGE TITLE */}
          <h2 className={`${anton.className} uppercase leading-[1.1] tracking-[0.04em] text-[3rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[6.5rem] xl:text-[7rem] text-white break-words`}>
            SOFTWARE
            <br />
            DEVELOPER
            <br />
            INTERN
          </h2>

          {/* COMPANY */}
          <div className="mt-16 lg:mt-24">
            <div className="font-[family:var(--font-inter)] text-sm uppercase tracking-[0.28em] text-white/90">
              RECODE AI SOLUTIONS
            </div>
            <div className="mt-4 font-[family:var(--font-inter)] text-sm uppercase tracking-[0.2em] text-white/40">
              NOV 2025 — PRESENT
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: DESCRIPTION */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="flex flex-col lg:w-7/12 lg:pt-32"
        >
          <div className="flex flex-col max-w-3xl">
            {/* PRIMARY STATEMENT */}
            <h3 className="font-[family:var(--font-inter)] text-2xl font-light leading-[1.35] tracking-[-0.03em] text-white/92 md:text-4xl">
              Engineering AI-powered recruitment workflows, intelligent automation systems, and scalable recruiter experiences for production hiring platforms.
            </h3>

            {/* SUPPORTING DESCRIPTION */}
            <div className="mt-10 max-w-2xl">
              <p className="font-[family:var(--font-inter)] text-base leading-relaxed text-white/55 md:text-lg">
                Contributing to the Keezlo recruitment platform through ATS workflow development, AI-assisted recruiter tools, recommendation systems, RAG-based integrations, and frontend platform engineering using React, MongoDB, and Azure AI services.
              </p>
            </div>

            {/* CAPABILITY PILLS */}
            <div className="mt-14 flex flex-wrap gap-4">
              {capabilities.map((item) => (
                <div key={item} className="relative border border-white/15 bg-white/[0.03] px-5 py-4 font-[family:var(--font-inter)] text-[11px] uppercase tracking-[0.25em] text-white/70 backdrop-blur-sm">
                  {item}
                  {/* CORNER DETAILS */}
                  <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-white/40" />
                  <span className="absolute right-0 top-0 h-2 w-2 border-r border-t border-white/40" />
                  <span className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-white/40" />
                  <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-white/40" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* GRADIENT BORDER BOTTOM */}
      <div 
        className="absolute bottom-0 left-0 w-full z-50"
        style={{
          height: "4px",
          background: "linear-gradient(90deg, #FF6B00, #005F73, #FF0000)"
        }}
      />
    </section>
  );
}

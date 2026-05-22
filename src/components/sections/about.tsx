
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Anton, Inter, Pixelify_Sans } from "next/font/google";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: "400",
});

const highlights = [
  "AI SYSTEMS",
  "FULL STACK",
  "AUTOMATION",
  "COMPUTER VISION",
];

const TopPattern = () => {
  return (
    <div className="absolute top-8 right-8 z-0 pointer-events-none hidden md:block">
      <svg width="60" height="60" viewBox="0 0 60 60">
        {/* Base Grid */}
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 4 }).map((_, col) => (
            <path
              key={`top-${row}-${col}`}
              d={`M${col * 15 + 2} ${row * 15 + 13} L${col * 15 + 13} ${row * 15 + 2}`}
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="1"
            />
          ))
        )}
        {/* Animated Arrows */}
        <motion.g
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.3, 1], repeatDelay: 0.5 }}
        >
          <path d="M17 28 L28 17 M20 17 L28 17 L28 25" stroke="white" strokeWidth="1.5" fill="none" />
        </motion.g>
        <motion.g
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.3, 1], repeatDelay: 0.5, delay: 0.75 }}
        >
          <path d="M47 13 L58 2 M50 2 L58 2 L58 10" stroke="white" strokeWidth="1.5" fill="none" />
        </motion.g>
      </svg>
    </div>
  );
};

const BottomPattern = () => {
  return (
    <div className="absolute bottom-8 left-8 z-0 pointer-events-none hidden md:block">
      <svg width="60" height="60" viewBox="0 0 60 60">
        {/* Base Grid */}
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 4 }).map((_, col) => (
            <g key={`bot-${row}-${col}`}>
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
        {/* Animated X and > */}
        <motion.g
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.3, 1], repeatDelay: 0.5 }}
        >
          <path d="M17 17 L28 28 M17 28 L28 17" stroke="white" strokeWidth="1.5" fill="none" />
        </motion.g>
        <motion.g
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.3, 1], repeatDelay: 0.5, delay: 0.75 }}
        >
          <path d="M43 17 L37.5 22.5 L43 28" stroke="white" strokeWidth="1.5" fill="none" />
        </motion.g>
      </svg>
    </div>
  );
};

const HeartPattern = () => {
  return (
    <div className="absolute bottom-8 right-8 z-0 pointer-events-none hidden md:block">
      <svg width="60" height="60" viewBox="0 0 60 60">
        {/* Base Grid */}
        {Array.from({ length: 4 }).map((_, row) =>
          Array.from({ length: 4 }).map((_, col) => (
            <g key={`heart-${row}-${col}`}>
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
        {/* Animated Heart */}
        <motion.g
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.3, 1], repeatDelay: 0.5 }}
        >
          <path d="M 17 28 L 22.5 22.5 L 28 28 M 17 32 L 28 43" stroke="white" strokeWidth="1.5" fill="none" />
        </motion.g>
        <motion.g
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, times: [0, 0.3, 1], repeatDelay: 0.5, delay: 0.3 }}
        >
          <path d="M 32 28 L 37.5 22.5 L 43 28 M 43 32 L 32 43" stroke="white" strokeWidth="1.5" fill="none" />
        </motion.g>
      </svg>
    </div>
  );
};

export default function About() {
  return (
    <section
      id="about"
      className={`
        ${anton.variable}
        ${inter.variable}
        relative
        overflow-hidden
        bg-[#111111]
        text-white
      `}
    >
      {/* MAIN WRAPPER */}
      <div
        className="
          relative
          min-h-screen
          border-y
          border-white/10
        "
      >


        {/* CONTENT GRID */}
        <div
          className="
            relative
            z-10
            grid
            min-h-screen
            grid-cols-1
            md:grid-cols-[1.5fr_2.5fr_2.5fr_1.5fr]
            md:grid-rows-2
          "
        >
          {/* EMPTY LEFT FRAME */}
          <div className="hidden md:block border-r border-white/10" />

          {/* TOP LEFT SQUARE */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="
              relative
              flex
              md:aspect-square
              flex-col
              justify-between
              border-b
              border-white/10
              md:border-r
              p-8
              md:p-12
              gap-16
              md:gap-0
            "
          >
            {/* GRAIN OVERLAY */}
            <div className="absolute inset-0 opacity-[0.03] mix-blend-soft-light pointer-events-none z-0">
              <div
                className="
                  h-full
                  w-full
                  bg-[url('/noise.jpg')]
                "
              />
            </div>

            {/* LABEL */}
            <div
              className="
                relative
                z-10
                w-fit
                border
                border-white/10
                px-6
                py-2
                text-xs
                tracking-[0.25em]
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
              <span className="relative z-10">ABOUT ME</span>
            </div>

            {/* HEADING */}
            <div className="relative z-10">
              <h2
                className={`
                  ${anton.className}
                  text-[2.5rem]
                  uppercase
                  leading-[0.88]
                  tracking-[-0.05em]
                  sm:text-[3.5rem]
                  lg:text-[5rem]
                `}
              >
                BUILDING
                <br />
                INTELLIGENT
                <br />
                SYSTEMS THAT
                <br />
                FEEL HUMAN.
              </h2>
            </div>

            {/* CROSSHAIR (Bottom Left) */}
            <div className="absolute left-0 bottom-0 w-4 h-4 flex items-center justify-center -translate-x-1/2 translate-y-1/2 text-white text-xl z-20 pointer-events-none hidden md:flex font-mono leading-none">
              +
            </div>

            {/* CROSSHAIR (Top Right) */}
            <div className="absolute right-0 top-0 w-4 h-4 flex items-center justify-center translate-x-1/2 -translate-y-1/2 text-white text-xl z-20 pointer-events-none hidden md:flex font-mono leading-none">
              +
            </div>
          </motion.div>

          {/* TOP RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 1.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="
              flex
              aspect-square
              items-center
              justify-center
              border-b
              border-white/10
              p-8
              md:p-12
            "
          >
            <div
              className="
                relative
                h-full
                aspect-[3/4]
                border
                border-white/10
                bg-[#1a1a1a]
              "
            >
              {/* CORNER L-BRACKETS */}
              <div className="absolute -top-[1px] -left-[1px] w-4 h-4 border-t-2 border-l-2 border-white z-20" />
              <div className="absolute -top-[1px] -right-[1px] w-4 h-4 border-t-2 border-r-2 border-white z-20" />
              <div className="absolute -bottom-[1px] -left-[1px] w-4 h-4 border-b-2 border-l-2 border-white z-20" />
              <div className="absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b-2 border-r-2 border-white z-20" />

              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src="/profile.jpg"
                  alt="Portrait"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="
                    object-cover
                    grayscale
                    contrast-125
                    brightness-75
                  "
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-black/20" />
              </div>
            </div>

            {/* CROSSHAIR (Bottom Right) */}
            <div className="absolute right-0 bottom-0 w-4 h-4 flex items-center justify-center translate-x-1/2 translate-y-1/2 text-white text-xl z-20 pointer-events-none hidden md:flex font-mono leading-none">
              +
            </div>
          </motion.div>

          {/* EMPTY RIGHT FRAME */}
          <div className="hidden md:block border-l border-white/10" />

          {/* EMPTY LEFT FRAME */}
          <div className="hidden md:block border-r border-white/10" />

          {/* BOTTOM LEFT HIGHLIGHTS */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2,
              duration: 1,
            }}
            viewport={{ once: true }}
            className="
              relative
              flex
              flex-col
              justify-center
              gap-5
              border-b
              md:border-b-0
              md:border-r
              border-white/10
              p-8
              md:p-12
            "
          >
            <TopPattern />
            <BottomPattern />

            <div className="relative z-10 flex flex-col items-start gap-8 mt-2">
              <p className="font-[family:var(--font-inter)] text-white/50 text-sm md:text-base max-w-xs leading-relaxed">
                Ready to build something extraordinary? Let's collaborate on your next digital product.
              </p>

              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="
                  group
                  relative
                  flex
                  items-center
                  justify-center
                  bg-white
                  border border-white
                  px-6
                  py-3
                  text-black
                  shadow-[0_4px_0_0_#999999]
                  transition-all
                  duration-150
                  active:translate-y-[4px]
                  active:shadow-none
                  hover:bg-gray-200
                "
              >
                <div className="absolute top-1.5 left-1.5 text-black/40">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
                  </svg>
                </div>
                <div className="absolute top-1.5 right-1.5 transform rotate-45 text-black/40">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
                  </svg>
                </div>
                <div className="absolute bottom-1.5 left-1.5 transform rotate-90 text-black/40">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
                  </svg>
                </div>
                <div className="absolute bottom-1.5 right-1.5 transform -rotate-45 text-black/40">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3 h-3">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
                  </svg>
                </div>

                <span className={`relative z-10 flex items-center ${pixelify.className} font-bold text-base tracking-widest uppercase`}>
                  GET IN TOUCH
                </span>
              </button>
            </div>
          </motion.div>

          {/* BOTTOM RIGHT DESCRIPTION */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 1,
            }}
            viewport={{ once: true }}
            className="
              relative
              flex
              flex-col
              justify-start
              gap-10
              p-8
              md:p-12
            "
          >
            {/* GRAIN OVERLAY */}
            <div className="absolute inset-0 opacity-[0.03] mix-blend-soft-light pointer-events-none z-0">
              <div className="h-full w-full bg-[url('/noise.jpg')]" />
            </div>

            <HeartPattern />

            <p
              className="
                max-w-xl
                font-[family:var(--font-inter)]
                text-lg
                leading-relaxed
                text-white/75
                md:text-xl
              "
            >
              Building intelligent systems that feel seamless,
              human, and purposeful.
            </p>

            <p
              className="
                max-w-xl
                font-[family:var(--font-inter)]
                text-base
                leading-relaxed
                text-white/45
                md:text-lg
              "
            >
              I specialize in AI-integrated products, intelligent
              automation, and full-stack engineering — creating
              digital experiences that transform complexity into
              clarity.
            </p>

            {/* HIGHLIGHTS (Moved to 4th square) */}
            <div className="relative z-10 flex flex-wrap gap-3 mt-2">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="
                    relative
                    border
                    border-white/15
                    bg-white/[0.03]
                    px-4
                    py-2.5
                    font-[family:var(--font-inter)]
                    text-[10px]
                    uppercase
                    tracking-[0.2em]
                    text-white/60
                    backdrop-blur-sm
                  "
                >
                  {item}

                  {/* CORNER DETAILS */}
                  <span className="absolute left-0 top-0 h-1.5 w-1.5 border-l border-t border-white/40" />
                  <span className="absolute right-0 top-0 h-1.5 w-1.5 border-r border-t border-white/40" />
                  <span className="absolute bottom-0 left-0 h-1.5 w-1.5 border-b border-l border-white/40" />
                  <span className="absolute bottom-0 right-0 h-1.5 w-1.5 border-b border-r border-white/40" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* EMPTY RIGHT FRAME */}
          <div className="hidden md:block border-l border-white/10" />
        </div>
      </div>
    </section>
  );
}


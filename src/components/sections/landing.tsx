"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ArrowUpRight, Menu, Plus, Phone, Mail, MapPin, X } from "lucide-react";
import { Anton, Inter, Pixelify_Sans } from "next/font/google";
import ResumeDrawer from "@/components/resume-drawer";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pixelify",
});

const MenuIcon = () => (
  <svg width="32" height="20" viewBox="0 0 32 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="32" height="1" fill="currentColor" />
    <rect x="0" y="9" width="32" height="3" fill="currentColor" />
    <rect x="0" y="19" width="32" height="1" fill="currentColor" />
  </svg>
);

const navItems = [
  { label: "ABOUT", id: "about" },
  { label: "EXPERIENCE", id: "experience" },
  { label: "PROJECTS", id: "projects" },
  { label: "SKILLS", id: "skills" },
  { label: "ACHIEVEMENTS", id: "achievements" },
  { label: "CONTACT", id: "contact" },
];

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 120,
    scale: 0.92,
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Landing() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setIsMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 500); // Allow overlay animation to finish before scrolling
  };

  return (
    <section
      className={`${anton.variable} ${inter.variable} relative min-h-[115vh] lg:min-h-[130vh] overflow-x-hidden bg-[#111111] text-black`}
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="
          absolute inset-0
          bg-[url('/landingmount.jpg')]
          bg-cover
          bg-center
          blur-[3px]
          scale-[1.05]
        "
      />

      {/* GRAIN OVERLAY */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-multiply">
        <div
          className="
            h-full
            w-full
            bg-[url('https://grainy-gradients.vercel.app/noise.svg')]
          "
        />
      </div>

      {/* GRID SYSTEM */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Vertical */}
        <div className="absolute left-1/4 top-0 h-full w-px bg-black/10" />
        <div className="absolute left-2/4 top-0 h-full w-px bg-black/10" />
        <div className="absolute left-3/4 top-0 h-full w-px bg-black/10" />

        {/* Horizontal */}
        <div className="absolute top-1/4 left-0 h-px w-full bg-black/10" />
        <div className="absolute top-2/4 left-0 h-px w-full bg-black/10" />
        <div className="absolute top-3/4 left-0 h-px w-full bg-black/10" />

        {/* Intersections */}
        {[1, 2, 3].map((x) =>
          [1, 2, 3].map((y) => (
            <Plus
              key={`${x}-${y}`}
              className="absolute text-black/60 w-3 h-3 -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${x * 25}%`,
                top: `${y * 25}%`,
              }}
              strokeWidth={2}
            />
          ))
        )}
      </div>

      {/* NAVBAR */}
      <header className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-2">
          <div className="text-xl font-semibold tracking-tight">AB</div>
        </div>

        <button
          suppressHydrationWarning
          onClick={() => setIsMenuOpen(true)}
          className="transition-opacity duration-300 hover:opacity-60"
        >
          <MenuIcon />
        </button>
      </header>

      {/* MAIN CONTENT */}
      <div className="relative z-20 flex min-h-[90vh] lg:min-h-screen flex-col justify-center px-6 md:px-12">
        <div className="flex flex-col items-center justify-center w-full relative -mt-16 lg:-mt-24">

          {/* CENTERED TEXT */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="leading-none text-center flex flex-col items-center"
          >
            <motion.h1
              variants={item}
              className={`
                ${anton.className}
                text-[4.5rem]
                uppercase
                tracking-[0.02em]
                sm:text-[6rem]
                md:text-[9rem]
                lg:text-[11.5rem]
                xl:text-[14rem]
              `}
            >
              ANANDU
            </motion.h1>

            <motion.h1
              variants={item}
              className={`
                -mt-2 md:-mt-4
                ${anton.className}
                text-[4.5rem]
                uppercase
                tracking-[0.02em]
                sm:text-[6rem]
                md:text-[9rem]
                lg:text-[11.5rem]
                xl:text-[14rem]
              `}
            >
              BINY
            </motion.h1>
          </motion.div>

          {/* RIGHT FLOATING MENU */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.6,
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              mt-12
              md:mt-20
              flex
              flex-col
              items-center
              text-center
              gap-8
              lg:absolute
              lg:right-0
              lg:top-1/2
              lg:-translate-y-1/2
              lg:mt-0
              lg:items-start
              lg:text-left
            "
          >
            {/* CONTACT INFO */}
            <div className="space-y-4 flex flex-col items-center lg:items-start">
              <div className="flex items-center gap-4 text-black/70">
                <Phone strokeWidth={1} size={16} />
                <span className="font-mono font-light text-xs tracking-[0.25em] md:text-sm uppercase">+91 8590619382</span>
              </div>
              <div className="flex items-center gap-4 text-black/70">
                <Mail strokeWidth={1} size={16} />
                <span className="font-mono font-light text-xs tracking-[0.25em] md:text-sm uppercase">anandubiny@gmail.com</span>
              </div>
              <div className="flex items-center gap-4 text-black/70">
                <MapPin strokeWidth={1} size={16} />
                <span className="font-mono font-light text-xs tracking-[0.25em] md:text-sm uppercase">Thodupuzha, 686056</span>
              </div>
            </div>

            {/* RESUME BUTTON */}
            <button
              suppressHydrationWarning
              onClick={() => setIsResumeOpen(true)}
              className="
                group
                relative
                flex
                items-center
                justify-center
                bg-[#222222]
                border border-white/20
                px-12
                py-4
                mt-4
                text-white
                shadow-[0_6px_0_0_#000000]
                transition-all
                duration-150
                active:translate-y-[6px]
                active:shadow-none
                hover:bg-[#2a2a2a]
              "
            >
              <div className="absolute top-2 left-2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5 text-white/50">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
                </svg>
              </div>
              <div className="absolute top-2 right-2 transform rotate-45">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5 text-white/50">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
                </svg>
              </div>
              <div className="absolute bottom-2 left-2 transform rotate-90">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5 text-white/50">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
                </svg>
              </div>
              <div className="absolute bottom-2 right-2 transform -rotate-45">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5 text-white/50">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
                </svg>
              </div>

              <span className={`relative z-10 flex items-center ${pixelify.className} font-bold text-xl tracking-widest`}>
                RESUME
              </span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM MARQUEE (Between center grids) */}
      <div className="absolute bottom-16 lg:bottom-8 left-0 w-full md:left-[25%] md:w-[50%] h-32 border-y border-black/10 flex items-center z-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/10 px-6 py-2 text-xs tracking-[0.25em] font-mono font-light backdrop-blur-md bg-black/60 text-white z-30">
          <div className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
          <div className="absolute -top-[1px] -left-[1px] w-2 h-2 border-t-2 border-l-2 border-white" />
          <div className="absolute -top-[1px] -right-[1px] w-2 h-2 border-t-2 border-r-2 border-white" />
          <div className="absolute -bottom-[1px] -left-[1px] w-2 h-2 border-b-2 border-l-2 border-white" />
          <div className="absolute -bottom-[1px] -right-[1px] w-2 h-2 border-b-2 border-r-2 border-white" />
          <span className="relative z-10">ENGINEERING DOMAINS</span>
        </div>

        <div className="w-full h-full overflow-hidden flex items-center">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
            className={`flex whitespace-nowrap ${anton.className} text-3xl tracking-wide uppercase items-center text-white`}
          >
            <div className="flex items-center gap-16 min-w-max pr-16">
              <span>AI Engineer</span>
              <span className="text-white/30 font-mono text-2xl">+</span>
              <span>Software Developer</span>
              <span className="text-white/30 font-mono text-2xl">+</span>
              <span>Frontend Engineer</span>
              <span className="text-white/30 font-mono text-2xl">+</span>
            </div>
            <div className="flex items-center gap-16 min-w-max pr-16">
              <span>AI Engineer</span>
              <span className="text-white/30 font-mono text-2xl">+</span>
              <span>Software Developer</span>
              <span className="text-white/30 font-mono text-2xl">+</span>
              <span>Frontend Engineer</span>
              <span className="text-white/30 font-mono text-2xl">+</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* RESUME DRAWER */}
      <ResumeDrawer open={isResumeOpen} onClose={() => setIsResumeOpen(false)} />

      {/* FULLSCREEN NAV MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-[#0b0b0b] text-white"
          >
            {/* NOISE OVERLAY */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.05] mix-blend-soft-light">
              <div className="h-full w-full bg-[url('/noise.jpg')]" />
            </div>

            {/* HEADER */}
            <header className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12">
              <div className="flex items-center gap-2">
                <div className="text-xl font-semibold tracking-tight text-white/50">AB</div>
              </div>

              <button
                suppressHydrationWarning
                onClick={() => setIsMenuOpen(false)}
                className="transition-transform duration-300 hover:rotate-90 hover:opacity-60"
              >
                <X size={34} strokeWidth={1.5} />
              </button>
            </header>

            {/* MENU ITEMS */}
            <div className="relative z-20 flex flex-1 flex-col items-center justify-center gap-6 px-6">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{
                    delay: 0.1 + index * 0.05,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`
                    ${anton.className}
                    group
                    relative
                    text-[3rem]
                    uppercase
                    leading-[0.9]
                    tracking-[0.02em]
                    text-white/60
                    transition-colors
                    duration-300
                    hover:text-white
                    sm:text-[4rem]
                    md:text-[5.5rem]
                  `}
                >
                  {item.label}
                  <span className="absolute -left-12 top-1/2 hidden h-0.5 w-8 -translate-y-1/2 scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:scale-x-100 md:block" />
                  <span className="absolute -right-12 top-1/2 hidden h-0.5 w-8 -translate-y-1/2 scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:scale-x-100 md:block" />
                </motion.button>
              ))}
            </div>

            {/* FOOTER INFO */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="relative z-20 flex justify-center pb-12"
            >

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

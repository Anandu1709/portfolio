"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Anton, Inter, Pixelify_Sans } from "next/font/google";
import { Component as Globe } from "@/components/ui/interactive-globe";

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

const CustomButtonLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  return (
    <Link
      href={href}
      target="_blank"
      className="
        group/btn
        relative
        flex
        items-center
        justify-center
        bg-white
        border border-white
        px-4
        py-1.5
        text-black
        shadow-[0_3px_0_0_#999999]
        transition-all
        duration-150
        active:translate-y-[3px]
        active:shadow-none
        hover:bg-gray-200
      "
    >
      <div className="absolute top-1 left-1 text-black/40">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-2.5 h-2.5">
          <circle cx="12" cy="12" r="10" />
          <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
        </svg>
      </div>
      <div className="absolute top-1 right-1 transform rotate-45 text-black/40">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-2.5 h-2.5">
          <circle cx="12" cy="12" r="10" />
          <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
        </svg>
      </div>
      <div className="absolute bottom-1 left-1 transform rotate-90 text-black/40">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-2.5 h-2.5">
          <circle cx="12" cy="12" r="10" />
          <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
        </svg>
      </div>
      <div className="absolute bottom-1 right-1 transform -rotate-45 text-black/40">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-2.5 h-2.5">
          <circle cx="12" cy="12" r="10" />
          <line x1="6.5" y1="6.5" x2="17.5" y2="17.5" />
        </svg>
      </div>
      <span className={`relative z-10 flex items-center ${pixelify.className} font-bold text-[11px] tracking-widest uppercase`}>
        {children}
      </span>
    </Link>
  );
};

const bodhiGrid = [
  "/icon/icon1.png", "/icon/icon2.png", null,
  "/icon/icon3.png", null, "/icon/icon4.png",
  null, "/icon/icon5.png", "/icon/icon6.png",
  "/icon/icon7.png", null, "/icon/icon8.png"
];

const projects = [
  {
    number: "01",
    title: "ANTIPHISH",
    description:
      "AI-powered phishing detection system designed to identify malicious URLs and scam content through real-time intelligent analysis.",
    github: "https://github.com/abin-regi/AntiPhish",
    live: "https://abin-regi.github.io/antiphishweb/",
    icon: "/icon/icon1.png",
  },
  {
    number: "02",
    title: "PLAN IT",
    description:
      "Generative AI floor planning system capable of transforming user inputs into customizable architectural layouts.",
    github: "https://github.com/Anandu1709/floorplan_generator",
    live: "",
    icon: "/icon/icon2.png",
  },
  {
    number: "03",
    title: "NOSEPASS",
    description:
      "Hands-free interactive drawing experience powered by real-time facial landmark tracking and computer vision.",
    github: "https://github.com/Anandu1709/nosepass",
    live: "https://nosegame-1.onrender.com/",
    icon: "/icon/icon3.png",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className={`
        ${anton.variable}
        ${inter.variable}
        relative
        overflow-hidden
        bg-[#0b0b0b]
        text-white
      `}
    >
      {/* GLOBAL NOISE OVERLAY */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] mix-blend-soft-light">
        <div className="h-full w-full bg-[url('/noise.jpg')]" />
      </div>

      {/* GRID LINES */}
      <div className="absolute inset-0 z-0">
        <div className="absolute left-[12%] top-0 h-full w-px bg-white/10" />
        <div className="absolute left-1/2 top-0 h-full w-px bg-white/10" />
        <div className="absolute right-[12%] top-0 h-full w-px bg-white/10" />
      </div>

      {/* TOP MARQUEE */}
      <div
        className="
          relative
          overflow-hidden
          border-y
          border-white/10
          py-10
        "
      >
        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex w-max"
        >
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="
                flex
                items-center
                gap-24
                pr-24
              "
            >
              {[...Array(6)].map((_, j) => (
                <span
                  key={j}
                  className={`
                    ${anton.className}
                    text-[5rem]
                    uppercase
                    leading-none
                    tracking-[-0.05em]
                    text-white
                    md:text-[8rem]
                    lg:text-[10rem]
                  `}
                >
                  PROJECTS
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* PROJECT GRID */}
      <div className="relative z-10 px-6 py-20 md:px-12">
        <div className="relative mx-auto max-w-[1700px]">
          <div
            className="
              grid
              grid-cols-1
              gap-0
              border
              border-white/10
              lg:grid-cols-3
            "
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.15,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true }}
                className="
                group
                relative
                flex
                min-h-[400px]
                flex-col
                justify-between
                border-b
                border-white/10
                bg-[#0f0f0f]
                lg:border-b-0
                lg:border-r
              "
              >
                {/* TOP CONTENT */}
                <div className="relative z-10 p-6 md:p-8">

                  {/* NUMBER */}
                  <div
                    className={`
                    ${inter.className}
                    text-sm
                    tracking-[0.2em]
                    text-white/35
                  `}
                  >
                    {project.number}
                  </div>

                  {/* TITLE */}
                  <h2
                    className={`
                    mt-12
                    ${anton.className}
                    text-[4rem]
                    uppercase
                    leading-[0.9]
                    tracking-[-0.05em]
                    md:text-[5rem]
                  `}
                  >
                    {project.title}
                  </h2>

                  {/* DESCRIPTION */}
                  <p
                    className={`
                    mt-6
                    max-w-md
                    ${inter.className}
                    text-lg
                    leading-relaxed
                    text-white/60
                  `}
                  >
                    {project.description}
                  </p>
                </div>

                {/* BOTTOM SECTION */}
                <div
                  className="
                  relative
                  z-10
                  grid
                  grid-cols-[1fr_80px]
                  border-t
                  border-white/10
                "
                >
                  {/* LINKS */}
                  <div
                    className="
                    flex
                    items-center
                    gap-4
                    border-r
                    border-white/10
                    px-6
                    py-8
                  "
                  >
                    {/* GITHUB */}
                    <CustomButtonLink href={project.github}>
                      GITHUB
                    </CustomButtonLink>

                    {/* LIVE SITE */}
                    {project.live && (
                      <CustomButtonLink href={project.live}>
                        VIEW
                      </CustomButtonLink>
                    )}
                  </div>

                  {/* ICON BOX */}
                  <div
                    className="
                    flex
                    items-center
                    justify-center
                    overflow-hidden
                  "
                  >
                    <div
                      className="flex items-center justify-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[360deg]"
                    >
                      <Image
                        src={project.icon}
                        alt={project.title}
                        width={30}
                        height={30}
                        className="object-contain scale-[2]"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ===================================================== */}
          {/* MERLIN FEATURED PROJECT                               */}
          {/* ===================================================== */}
          <div className="relative mx-auto mt-12 max-w-6xl">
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
                overflow-hidden
                border
                border-white/10
                bg-[#0d0d0d]
              "
            >
              {/* GRAIN OVERLAY */}
              <div className="absolute inset-0 opacity-[0.08] mix-blend-soft-light pointer-events-none">
                <div
                  className="
                  h-full
                  w-full
                  bg-[url('/noise.jpg')]
                  bg-cover
                  bg-center
                "
                />
              </div>



              {/* MAIN LAYOUT */}
              <div
                className="
                relative
                z-10
                grid
                grid-cols-1
                lg:grid-cols-2
              "
              >
                {/* ===================================================== */}
                {/* LEFT CONTENT */}
                {/* ===================================================== */}

                <div
                  className="
                  flex
                  flex-col
                  border-b
                  border-white/10
                  p-6
                  md:p-8
                  lg:border-b-0
                  lg:border-r
                "
                >
                  <div>
                    {/* NUMBER */}
                    <div
                      className={`
                      ${inter.className}
                      text-sm
                      tracking-[0.2em]
                      text-white/35
                    `}
                    >
                      04
                    </div>

                    {/* HUGE TITLE */}
                    <h2
                      className={`
                      mt-2
                      ${anton.className}
                      text-[3.5rem]
                      uppercase
                      leading-[0.85]
                      tracking-[-0.06em]
                      md:text-[4.5rem]
                      lg:text-[5.5rem]
                    `}
                    >
                      MERLIN
                    </h2>

                    {/* SUBTITLE */}
                    <p
                      className={`
                      mt-2
                      ${inter.className}
                      text-xs
                      uppercase
                      tracking-[0.35em]
                      text-white/60
                      md:text-sm
                    `}
                    >
                      Agentic AI Desktop Automation System
                    </p>

                    {/* PRIMARY DESCRIPTION */}
                    <p
                      className={`
                      mt-6
                      max-w-2xl
                      ${inter.className}
                      text-base
                      leading-relaxed
                      text-white/75
                      md:text-lg
                    `}
                    >
                      Autonomous desktop intelligence designed
                      to execute multi-step workflows through
                      voice interaction, intelligent planning,
                      and real-time system control.
                    </p>

                    {/* SECONDARY DESCRIPTION */}
                    <p
                      className={`
                      mt-4
                      max-w-2xl
                      ${inter.className}
                      text-sm
                      leading-relaxed
                      text-white/45
                      md:text-base
                    `}
                    >
                      Built with a hybrid deterministic + LLM-routed
                      architecture featuring sub-15ms local skill
                      execution, bounded planning orchestration,
                      wake-word detection, and voice-driven
                      system automation.
                    </p>

                    {/* CAPABILITY ROW */}
                    <div
                      className="
                      mt-8
                      flex
                      flex-wrap
                      gap-x-8
                      gap-y-5
                    "
                    >
                      {[
                        "VOICE CONTROL",
                        "AGENTIC AI",
                        "MULTI-STEP PLANNING",
                        "LOCAL EXECUTION",
                        "WAKE-WORD DETECTION",
                      ].map((item) => (
                        <div
                          key={item}
                          className="
                          flex
                          items-center
                          gap-3
                        "
                        >
                          <span className="text-white/40">+</span>

                          <span
                            className={`
                            ${inter.className}
                            text-[10px]
                            uppercase
                            tracking-[0.22em]
                            text-white/75
                          `}
                          >
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ===================================================== */}
                  {/* CTA ROW */}
                  {/* ===================================================== */}

                  <div
                    className="
                    mt-10
                    flex
                    flex-col
                    gap-4
                    xl:flex-row
                  "
                  >
                    {/* TERMINAL INSTALL */}
                    <div
                      className="
                      flex
                      items-center
                      border
                      border-[#2e6f3e]
                      bg-black
                      px-4
                      py-3
                      font-mono
                      text-xs
                      text-[#8effa0]
                      shadow-[0_0_40px_rgba(80,255,120,0.08)]
                    "
                    >
                      <span className="mr-3 text-[#6cff84]">{">_"}</span>

                      <span>pip install merlin-assistant</span>

                      <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                        }}
                        className="
                        ml-2
                        h-4
                        w-[8px]
                        bg-[#8effa0]
                      "
                      />
                    </div>

                    {/* GITHUB BUTTON */}
                    <CustomButtonLink href="https://github.com/Anandu1709/Merlin.git">
                      GITHUB
                    </CustomButtonLink>
                  </div>
                </div>

                {/* ===================================================== */}
                {/* RIGHT VISUAL */}
                {/* ===================================================== */}

                <div
                  className="
                  relative
                  flex
                  items-center
                  justify-center
                  overflow-hidden
                  p-6
                  md:p-8
                "
                >


                  {/* PLUS SIGNS */}
                  <div className="absolute left-10 top-10 text-white/60 pointer-events-none">+</div>
                  <div className="absolute right-10 top-10 text-white/60 pointer-events-none">+</div>
                  <div className="absolute bottom-10 left-10 text-white/60 pointer-events-none">+</div>
                  <div className="absolute bottom-10 right-10 text-white/60 pointer-events-none">+</div>

                  {/* INTERACTIVE GLOBE */}
                  <div className="relative z-10 flex items-center justify-center mix-blend-screen pointer-events-auto">
                    <Globe
                      size={300}
                      dotColor="rgba(255, 255, 255, ALPHA)"
                      arcColor="transparent"
                      markerColor="transparent"
                      markers={[]}
                      connections={[]}
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* THIN COLORED BOTTOM BORDER ALIGNED TO MERLIN */}
            <div className="absolute -bottom-[3.5px] left-0 z-20 hidden w-full items-center justify-between lg:flex">
              <div className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-gradient-to-r from-[#FF6B00] via-[#005F73] to-[#FF0000]" />
              {[...Array(3)].map((_, i) => (
                <svg key={i} width="7" height="7" viewBox="0 0 7 7" fill="none" className="relative z-10 text-white/60">
                  <path d="M3.5 0V7M0 3.5H7" stroke="currentColor" strokeWidth="1" />
                </svg>
              ))}
            </div>

            {/* MOBILE FALLBACK BORDER */}
            <div className="absolute -bottom-[3.5px] left-0 z-20 flex w-full items-center justify-between lg:hidden">
              <div className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-gradient-to-r from-[#FF6B00] via-[#005F73] to-[#FF0000]" />
              {[...Array(2)].map((_, i) => (
                <svg key={i} width="7" height="7" viewBox="0 0 7 7" fill="none" className="relative z-10 text-white/60">
                  <path d="M3.5 0V7M0 3.5H7" stroke="currentColor" strokeWidth="1" />
                </svg>
              ))}
            </div>
          </div>

          {/* ===================================================== */}
          {/* BODHI FEATURED PROJECT                                */}
          {/* ===================================================== */}
          <div className="relative mx-auto mt-12 max-w-4xl">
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
                overflow-hidden
                border
                border-white/10
                bg-[#0d0d0d]
              "
            >
              {/* GRAIN OVERLAY */}
              <div className="absolute inset-0 opacity-[0.08] mix-blend-soft-light pointer-events-none">
                <div
                  className="
                    h-full
                    w-full
                    bg-[url('/noise.jpg')]
                    bg-cover
                    bg-center
                  "
                />
              </div>

              {/* MAIN LAYOUT */}
              <div
                className="
                  relative
                  z-10
                  grid
                  grid-cols-1
                  lg:grid-cols-2
                "
              >
                {/* ===================================================== */}
                {/* LEFT CONTENT: 3x4 GRID */}
                {/* ===================================================== */}
                <div className="relative border-b border-white/10 lg:border-b-0 lg:border-r">
                  <div className="relative grid h-full w-full grid-cols-3 grid-rows-4">
                    {/* Grid items */}
                    {bodhiGrid.map((icon, i) => (
                      <div
                        key={i}
                        className="
                          relative
                          flex
                          aspect-square
                          items-center
                          justify-center
                          border-[0.5px]
                          border-white/10
                          p-4
                          transition-colors
                          duration-500
                          hover:bg-white/[0.02]
                        "
                      >
                        {icon && (
                          <div className="relative h-1/2 w-1/2 transition-transform duration-700 hover:scale-110 hover:rotate-3">
                            <Image
                              src={icon}
                              alt={`Bodhi Icon ${i}`}
                              fill
                              sizes="100px"
                              className="object-contain opacity-80"
                            />
                          </div>
                        )}
                      </div>
                    ))}

                    {/* Crosses at intersections */}
                    {[0, 1, 2, 3].map((x) =>
                      [0, 1, 2, 3, 4].map((y) => (
                        <div
                          key={`cross-${x}-${y}`}
                          className="
                            pointer-events-none
                            absolute
                            flex
                            h-3
                            w-3
                            -translate-x-1/2
                            -translate-y-1/2
                            items-center
                            justify-center
                            text-white/40
                          "
                          style={{
                            left: `${(x / 3) * 100}%`,
                            top: `${(y / 4) * 100}%`,
                          }}
                        >
                          <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
                            <path d="M3.5 0V7M0 3.5H7" stroke="currentColor" strokeWidth="1" />
                          </svg>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* ===================================================== */}
                {/* RIGHT CONTENT */}
                {/* ===================================================== */}
                <div
                  className="
                    flex
                    flex-col
                    justify-center
                    p-6
                    md:p-10
                    lg:p-12
                  "
                >
                  {/* NUMBER */}
                  <div
                    className={`
                      ${inter.className}
                      text-sm
                      tracking-[0.2em]
                      text-white/35
                    `}
                  >
                    05
                  </div>

                  {/* HUGE TITLE */}
                  <h2
                    className={`
                      mt-4
                      ${anton.className}
                      text-[2.5rem]
                      uppercase
                      leading-[0.9]
                      tracking-[-0.03em]
                      md:text-[3rem]
                      lg:text-[3.5rem]
                    `}
                  >
                    BODHI-DRISHYA '26
                  </h2>

                  {/* PRIMARY DESCRIPTION */}
                  <p
                    className={`
                      mt-6
                      max-w-md
                      ${inter.className}
                      text-sm
                      leading-relaxed
                      text-white/70
                      md:text-base
                    `}
                  >
                    Designed and developed a modern event platform for BODHI,
                    integrating immersive UI/UX, responsive frontend architecture,
                    animated interactions, and optimized event navigation to deliver
                    a seamless digital experience for technical fest participants
                    and organizers.
                  </p>

                  {/* CTA ROW */}
                  <div
                    className="
                      mt-12
                      flex
                      flex-wrap
                      gap-4
                    "
                  >
                    <CustomButtonLink href="https://github.com/abin-regi/bodhi.git">
                      GITHUB
                    </CustomButtonLink>

                    <CustomButtonLink href="https://bodhi-psi.vercel.app">
                      VIEW
                    </CustomButtonLink>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* THIN COLORED BOTTOM BORDER ALIGNED TO BODHI */}
            <div className="absolute -bottom-[3.5px] left-0 z-20 hidden w-full items-center justify-between lg:flex">
              <div className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-gradient-to-r from-[#005F73] via-[#FF6B00] to-[#FF0000]" />
              {[...Array(3)].map((_, i) => (
                <svg key={i} width="7" height="7" viewBox="0 0 7 7" fill="none" className="relative z-10 text-white/60">
                  <path d="M3.5 0V7M0 3.5H7" stroke="currentColor" strokeWidth="1" />
                </svg>
              ))}
            </div>

            {/* MOBILE FALLBACK BORDER */}
            <div className="absolute -bottom-[3.5px] left-0 z-20 flex w-full items-center justify-between lg:hidden">
              <div className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-gradient-to-r from-[#005F73] via-[#FF6B00] to-[#FF0000]" />
              {[...Array(2)].map((_, i) => (
                <svg key={i} width="7" height="7" viewBox="0 0 7 7" fill="none" className="relative z-10 text-white/60">
                  <path d="M3.5 0V7M0 3.5H7" stroke="currentColor" strokeWidth="1" />
                </svg>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

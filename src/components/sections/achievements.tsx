"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Anton, Inter, Pixelify_Sans } from "next/font/google";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  subsets: ["latin"],
});

function LinkedinIcon({ size = 24, className = "" }: { size?: number, className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: "400",
});

const achievements = [
  {
    number: "01",
    title: "FIRST PRIZE — VIDYUT 2025",
    description:
      "Awarded First Prize at Vidyut Hackathon 2025 for developing AntiPhish — an AI-powered browser extension designed to detect phishing links, scam pages, and malicious web content in real time.",
    meta: "2025 • AI SYSTEMS • HACKATHON",
    image: "/achievements/antiphish.jpg",
    link: "https://linkedin.com/posts/anandubiny_thrilled-to-announce-that-our-team-codeflux-activity-7360210076114087936-5LUV",
  },
  {
    number: "02",
    title: "TOP 15 — CAREHACK 2025",
    description:
      "Selected among the Top 15 teams out of 250 at CareHack 2025 for building intelligent healthcare and accessibility systems including NOSEPASS and CareNXT.",
    meta: "2025 • HEALTHCARE • AI",
    image: "/achievements/carehack.jpg",
    link: "https://www.linkedin.com/posts/abyshajan_carehack-carestack-innovationjourney-ugcPost-7389319539609513984-9Szs",
  },
  {
    number: "03",
    title: "SECOND PRIZE — INNOVISION 2K25",
    description:
      "Secured Second Prize at Innovision 2k25 for presenting an AI-driven engineering solution during the inter-college innovation exhibition.",
    meta: "2025 • INNOVATION • ENGINEERING",
    image: "/achievements/innovision.jpg",
    link: "https://linkedin.com/posts/anandubiny_thrilled-to-announce-that-our-team-codeflux-activity-7360210076114087936-5LUV",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className={`
        relative
        overflow-hidden
        bg-[#0a0a0a]
        text-white
      `}
    >
      {/* GRAIN */}
      <div className="absolute inset-0 opacity-[0.08] mix-blend-soft-light">
        <div className="h-full w-full bg-[url('/textures/dots-overlay.png')]" />
      </div>

      {/* GRID LINES */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute left-[16.66%] top-0 h-full w-px bg-white/10" />
        <div className="absolute left-[33.33%] top-0 h-full w-px bg-white/10" />
        <div className="absolute left-1/2 top-0 h-full w-px bg-white/10" />
        <div className="absolute left-[66.66%] top-0 h-full w-px bg-white/10" />
        <div className="absolute left-[83.33%] top-0 h-full w-px bg-white/10" />

        <div className="absolute top-1/2 left-0 h-px w-full bg-white/10" />
      </div>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-white/10 py-8">
        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex w-max"
        >
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-20 pr-20"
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
                  ACHIEVEMENTS
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* TITLE */}
      <div className="relative z-10 px-6 pt-24 md:px-12 flex justify-center">
        <h2
          className={`
            ${anton.className}
            text-[1.5rem]
            sm:text-[2rem]
            md:text-[3rem]
            lg:text-[4rem]
            xl:text-[5rem]
            uppercase
            leading-[0.9]
            tracking-[-0.02em]
            text-white
            whitespace-nowrap
          `}
        >
          TURNING IDEAS INTO RECOGNIZED SYSTEMS.
        </h2>
      </div>

      {/* GRID */}
      <div className="relative z-10 px-6 py-16 md:px-12">
        <div
          className="
            mx-auto
            grid
            max-w-[1200px]
            grid-cols-1
            border
            border-white/10
            lg:grid-cols-3
          "
        >
          {/* ROW 1 */}
          <ImageCard image={achievements[0].image} className="lg:col-span-2" />
          <DescriptionCard achievement={achievements[0]} className="lg:col-span-1" />

          {/* ROW 2 */}
          <DescriptionCard achievement={achievements[1]} className="lg:col-span-1 lg:order-none order-last" />
          <ImageCard image={achievements[1].image} className="lg:col-span-2" />

          {/* ROW 3 */}
          <ImageCard image={achievements[2].image} className="lg:col-span-2" />
          <DescriptionCard achievement={achievements[2]} className="lg:col-span-1" />
        </div>
      </div>
    </section>
  );
}

function ImageCard({ image, className = "" }: { image: string; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true }}
      className={`
        group
        relative
        h-full
        min-h-[280px]
        w-full
        overflow-hidden
        border-b
        border-r
        border-white/10
        ${className}
      `}
    >
      <Image
        src={image}
        alt="achievement"
        fill
        sizes="(max-width: 1024px) 100vw, 66vw"
        className="
          object-cover
          grayscale
          brightness-[0.8]
          transition-all
          duration-700
          ease-out
          group-hover:scale-[1.04]
          group-hover:grayscale-0
          group-hover:brightness-100
        "
      />
    </motion.div>
  );
}

function DescriptionCard({
  achievement,
  className = "",
}: {
  achievement: {
    number: string;
    title: string;
    description: string;
    meta: string;
    link: string;
  };
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true }}
      className={`
        relative
        flex
        h-full
        min-h-[280px]
        w-full
        flex-col
        justify-between
        border-b
        border-r
        border-white/10
        bg-[#0d0d0d]
        p-6
        md:p-8
        ${className}
      `}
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
          {achievement.number}
        </div>

        {/* TITLE */}
        <h3
          className={`
            mt-6
            max-w-md
            ${pixelify.className}
            text-[1.1rem]
            uppercase
            leading-[1.6]
            tracking-[0.14em]
            text-white/90
            md:text-[1.3rem]
          `}
        >
          {achievement.title}
        </h3>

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
          {achievement.description}
        </p>
      </div>

      {/* FOOTER */}
      <div>
        {/* META */}
        <div
          className={`
            mb-6
            ${inter.className}
            text-[11px]
            uppercase
            tracking-[0.25em]
            text-white/35
          `}
        >
          {achievement.meta}
        </div>

        {/* LINK */}
        <Link
          href={achievement.link}
          target="_blank"
          className="
            group/link
            inline-flex
            items-center
            text-white/70
            transition-all
            duration-300
            hover:text-white
          "
        >
          <LinkedinIcon 
            size={24} 
            className="
              transition-all 
              duration-300 
              group-hover/link:text-[#0a66c2]
              group-hover/link:scale-110
            " 
          />
        </Link>
      </div>

      {/* GRADIENT BORDER BOTTOM */}
      <div
        className="absolute bottom-0 left-0 w-full z-50"
        style={{
          height: "4px",
          background: "linear-gradient(90deg, #FF6B00, #005F73, #FF0000)"
        }}
      />
    </motion.div>
  );
}

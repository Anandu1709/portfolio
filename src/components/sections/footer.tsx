"use client";

import { ArrowUp } from "lucide-react";
import { Inter, Pixelify_Sans } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
});

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: "400",
});

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#050505] text-white px-6 py-5 md:px-12 md:py-6 overflow-hidden flex items-center justify-center">
      {/* NOISE OVERLAY */}
      <div className="absolute inset-0 opacity-[0.05] mix-blend-soft-light pointer-events-none">
        <div className="h-full w-full bg-[url('/noise.jpg')] bg-cover bg-center" />
      </div>

      {/* CENTER: COPYRIGHT */}
      <div className={`relative z-10 ${inter.className} text-[10px] md:text-xs tracking-[0.3em] text-white/30 uppercase text-center`}>
        © {new Date().getFullYear()} Anandu Biny. All rights reserved.
      </div>

      {/* RIGHT: BACK TO TOP */}
      <button
        onClick={scrollToTop}
        className="absolute right-6 md:right-12 z-20 group flex items-center justify-center border border-white/10 p-2.5 md:p-3 hover:border-white/40 transition-colors duration-300"
      >
        <ArrowUp size={14} className="text-white/50 group-hover:text-white group-hover:-translate-y-1 transition-all duration-300" />
      </button>
    </footer>
  );
}

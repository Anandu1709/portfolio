"use client";

import dynamic from "next/dynamic";

const SkillsSection = dynamic(
  () => import("@/components/sections/skills"),
  { ssr: false }
);

export default function SkillsWrapper() {
  return <SkillsSection />;
}

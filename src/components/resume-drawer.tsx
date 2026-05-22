"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Globe } from "lucide-react";
import { Anton, Inter } from "next/font/google";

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

function GithubIcon({ size = 24, className = "" }: { size?: number, className?: string }) {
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
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface ResumeDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeDrawer({ open, onClose }: ResumeDrawerProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* OVERLAY */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="
              fixed
              inset-0
              z-[90]
              bg-black/70
              backdrop-blur-sm
            "
          />

          {/* DRAWER */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            data-lenis-prevent="true"
            className={`
              fixed
              right-0
              top-0
              z-[100]
              h-full
              w-full
              overflow-y-auto
              overscroll-contain
              border-l
              border-white/10
              bg-[#0b0b0b]
              text-white
              md:max-w-[750px]
              ${inter.className}
            `}
          >
            {/* HEADER */}
            <div
              className="
                sticky
                top-0
                z-50
                flex
                items-center
                justify-between
                border-b
                border-white/10
                bg-[#0b0b0b]/90
                px-6
                py-5
                backdrop-blur-xl
              "
            >
              <div>
                <h2
                  className={`
                    ${anton.className}
                    text-3xl
                    uppercase
                    tracking-[-0.05em]
                  `}
                >
                  RESUME
                </h2>
              </div>

              <div className="flex items-center gap-3">
                {/* DOWNLOAD */}
                <a
                  href="/resume.pdf"
                  download
                  className="
                    group
                    flex
                    items-center
                    gap-2
                    border
                    border-white/10
                    px-4
                    py-2
                    text-xs
                    uppercase
                    tracking-[0.2em]
                    text-white/70
                    transition-all
                    duration-300
                    hover:bg-white
                    hover:text-black
                  "
                >
                  DOWNLOAD

                  <Download
                    size={14}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-y-[2px]
                    "
                  />
                </a>

                {/* CLOSE */}
                <button
                  onClick={onClose}
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    border
                    border-white/10
                    text-white/70
                    transition-colors
                    duration-300
                    hover:bg-white
                    hover:text-black
                  "
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* CONTENT */}
            <div className="px-6 py-10 md:px-10">
              {/* NAME */}
              <div className="border-b border-white/10 pb-10">
                <h1
                  className={`
                    ${anton.className}
                    text-[3rem]
                    sm:text-[4.5rem]
                    md:text-[5.5rem]
                    uppercase
                    leading-[0.9]
                    tracking-[-0.06em]
                    whitespace-nowrap
                  `}
                >
                  ANANDU BINY
                </h1>

                <div
                  className="
                    mt-6
                    space-y-2
                    text-sm
                    leading-relaxed
                    text-white/60
                  "
                >
                  <p>Thodupuzha, Idukki, India</p>
                  <p>+91 8590619328</p>
                  <p>anandubiny@gmail.com</p>

                  <div className="flex items-center gap-6 pt-5">
                    <Link
                      href="https://portfolio-git-main-anandubiny-4895s-projects.vercel.app/"
                      target="_blank"
                      className="text-white/50 transition-all duration-300 hover:text-white hover:scale-110"
                    >
                      <Globe size={22} />
                    </Link>

                    <Link
                      href="https://linkedin.com/in/anandubiny"
                      target="_blank"
                      className="text-white/50 transition-all duration-300 hover:text-[#0a66c2] hover:scale-110"
                    >
                      <LinkedinIcon size={22} />
                    </Link>

                    <Link
                      href="https://github.com/Anandu1709"
                      target="_blank"
                      className="text-white/50 transition-all duration-300 hover:text-white hover:scale-110"
                    >
                      <GithubIcon size={22} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* SUMMARY */}
              <ResumeSection title="PROFESSIONAL SUMMARY">
                <p className="text-white/70 leading-relaxed text-sm md:text-base">
                  Artificial Intelligence & Data Science graduate with experience in AI integration, workflow automation, full-stack application development, and building real-world software products. Currently working as a Software Developer Intern at Recode AI Solutions, contributing to the Keezlo recruitment platform through AI-powered resume parsing, ATS workflow automation, RAG-based implementations, and frontend development using React, Python, MongoDB, and Azure AI services. Passionate about AI engineering, scalable software systems, and intelligent automation.
                </p>
              </ResumeSection>

              {/* EXPERIENCE */}
              <ResumeSection title="EXPERIENCE">
                <div className="flex flex-col gap-2 mb-6">
                  <h3 className="text-lg text-white">Software Developer Intern — Recode AI Solutions</h3>
                  <p className="text-xs text-white/40 uppercase tracking-[0.2em]">Nov 2025 — Present</p>
                </div>
                <ul className="space-y-4 text-white/70 leading-relaxed text-sm md:text-base">
                  <li className="flex gap-4"><span className="text-white/30">•</span><span>Contributed to the development of the Keezlo recruitment platform by building and enhancing core ATS workflows, candidate pipeline systems, search/filtering modules, and recruiter-facing interfaces.</span></li>
                  <li className="flex gap-4"><span className="text-white/30">•</span><span>Led major frontend development and UI/UX improvements using React, significantly enhancing platform usability and recruiter experience across production workflows.</span></li>
                  <li className="flex gap-4"><span className="text-white/30">•</span><span>Implemented AI-powered bulk resume parsing and structured candidate data extraction using Azure AI services, improving candidate processing efficiency.</span></li>
                  <li className="flex gap-4"><span className="text-white/30">•</span><span>Developed AI-integrated features including recruiter assistance chatbots, recommendation systems, and RAG-based workflow enhancements.</span></li>
                  <li className="flex gap-4"><span className="text-white/30">•</span><span>Worked extensively with APIs, MongoDB, GitHub workflows, and deployment processes while optimizing frontend performance and system integrations for real-world production usage.</span></li>
                </ul>
              </ResumeSection>

              {/* PROJECTS */}
              <ResumeSection title="PROJECTS">
                <div className="space-y-10">
                  <div>
                    <h3 className="text-base text-white font-medium">AURA — Agentic Desktop AI Assistant</h3>
                    <p className="text-xs text-white/40 uppercase tracking-[0.2em] mt-1 mb-3">Python, LLMs</p>
                    <p className="text-white/70 leading-relaxed text-sm">Building an autonomous desktop assistant capable of understanding commands and performing multi-step tasks. Enables voice interaction, intelligent decision-making, and automated system control.</p>
                  </div>

                  <div>
                    <h3 className="text-base text-white font-medium">AntiPhish Browser Extension</h3>
                    <p className="text-xs text-white/40 uppercase tracking-[0.2em] mt-1 mb-3">JS, Python, ML</p>
                    <p className="text-white/70 leading-relaxed text-sm">Built a browser extension to detect and block phishing URLs and scam messages across web platforms. Implemented ML + rule-based URL analysis for real-time alerts and safe browsing.</p>
                  </div>

                  <div>
                    <h3 className="text-base text-white font-medium">PLAN IT AI-Powered Floor Plan Generator</h3>
                    <p className="text-xs text-white/40 uppercase tracking-[0.2em] mt-1 mb-3">Python, Flask, Stable Diffusion</p>
                    <p className="text-white/70 leading-relaxed text-sm">Developed a web app that generates 2D architectural floor plans from user inputs. Integrated Stable Diffusion to create fast, customizable layout designs.</p>
                  </div>

                  <div>
                    <h3 className="text-base text-white font-medium">AI Powered Waste Sorter</h3>
                    <p className="text-xs text-white/40 uppercase tracking-[0.2em] mt-1 mb-3">Python, TensorFlow, OpenCV, Servo Motors</p>
                    <p className="text-white/70 leading-relaxed text-sm">Designed a vision model to classify waste types and open the correct bin automatically. Integrated servo-controlled lids for real-time sorting automation.</p>
                  </div>

                  <div>
                    <h3 className="text-base text-white font-medium">NosePass</h3>
                    <p className="text-xs text-white/40 uppercase tracking-[0.2em] mt-1 mb-3">Python, OpenCV, MediaPipe</p>
                    <p className="text-white/70 leading-relaxed text-sm">Created a webcam-based game that lets users draw using nose movements. Implemented real-time face landmark tracking for hands-free interaction.</p>
                  </div>
                </div>
              </ResumeSection>

              {/* SKILLS */}
              <ResumeSection title="SKILLS">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs text-white/40 uppercase tracking-[0.2em] mb-2">Programming Languages</h3>
                    <p className="text-white/80 text-sm">Python, JavaScript, SQL</p>
                  </div>
                  <div>
                    <h3 className="text-xs text-white/40 uppercase tracking-[0.2em] mb-2">Frontend & Web Technologies</h3>
                    <p className="text-white/80 text-sm">React, HTML, CSS</p>
                  </div>
                  <div>
                    <h3 className="text-xs text-white/40 uppercase tracking-[0.2em] mb-2">Databases & Backend</h3>
                    <p className="text-white/80 text-sm">MongoDB, Database Design, Flask, REST APIs</p>
                  </div>
                  <div>
                    <h3 className="text-xs text-white/40 uppercase tracking-[0.2em] mb-2">AI/ML & Intelligent Systems</h3>
                    <p className="text-white/80 text-sm">Machine Learning, NLP, RAG, Azure AI Services, AI Integrations</p>
                  </div>
                  <div>
                    <h3 className="text-xs text-white/40 uppercase tracking-[0.2em] mb-2">Tools & Platforms</h3>
                    <p className="text-white/80 text-sm">Git, GitHub, Jupyter Notebook, Figma</p>
                  </div>
                </div>
              </ResumeSection>

              {/* EDUCATION */}
              <ResumeSection title="EDUCATION">
                <div className="space-y-10">
                  <div>
                    <h3 className="text-base text-white font-medium">Viswajyothi College of Engineering and Technology, Vazhakulam</h3>
                    <p className="text-sm text-white/70 mt-2">B.Tech in Artificial Intelligence & Data Science</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-sm text-white/60">
                      <div><span className="text-white/40 text-xs uppercase tracking-[0.1em] block mb-1">Minor</span>Mechanical Engineering</div>
                      <div><span className="text-white/40 text-xs uppercase tracking-[0.1em] block mb-1">Honours</span>Bioinformatics</div>
                      <div><span className="text-white/40 text-xs uppercase tracking-[0.1em] block mb-1">CGPA</span>8.42/10</div>
                      <div><span className="text-white/40 text-xs uppercase tracking-[0.1em] block mb-1">Duration</span>2022–2026</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base text-white font-medium">Co-operative Public School, Thodupuzha</h3>
                    <p className="text-sm text-white/70 mt-2">Higher Secondary Education</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-sm text-white/60">
                      <div><span className="text-white/40 text-xs uppercase tracking-[0.1em] block mb-1">Percentage</span>89%</div>
                      <div><span className="text-white/40 text-xs uppercase tracking-[0.1em] block mb-1">Duration</span>2020–2022</div>
                    </div>
                  </div>
                </div>
              </ResumeSection>

              {/* ACHIEVEMENTS */}
              <ResumeSection title="ACHIEVEMENTS">
                <ul className="space-y-4 text-white/80 text-sm">
                  <li className="flex gap-4"><span className="text-white/30">•</span><span>First Prize — Vidyut Hackathon 2025</span></li>
                  <li className="flex gap-4"><span className="text-white/30">•</span><span>Top 15 — CareHack 2025</span></li>
                  <li className="flex gap-4"><span className="text-white/30">•</span><span>Second Prize — Innovision 2k25</span></li>
                </ul>
              </ResumeSection>

              {/* CERTIFICATIONS */}
              <ResumeSection title="CERTIFICATIONS">
                <ul className="space-y-4 text-white/80 text-sm">
                  <li className="flex gap-4"><span className="text-white/30">•</span><span>Python For Data Science — NPTEL</span></li>
                  <li className="flex gap-4"><span className="text-white/30">•</span><span>Principles of Generative AI Certification — Infosys Springboard</span></li>
                </ul>
              </ResumeSection>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-16">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-xs text-white/40 uppercase tracking-[0.3em] whitespace-nowrap">
          {title}
        </h2>
        <div className="h-px w-full bg-white/10" />
      </div>
      <div>{children}</div>
    </div>
  );
}

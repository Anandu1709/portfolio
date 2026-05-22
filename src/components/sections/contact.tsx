"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  ArrowUpRight,
  Plus,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Anton, Inter, Pixelify_Sans } from "next/font/google";

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: "400",
});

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

function InstagramIcon({ size = 24, className = "" }: { size?: number, className?: string }) {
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
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    const form = e.currentTarget;

    const formData = new FormData(form);

    try {
      const response = await fetch(
        "https://formspree.io/f/mgvzqboa",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.ok) {
        alert("✅ Message sent successfully!");

        form.reset();
      } else {
        alert(
          "❌ Oops! Something went wrong. Please try again."
        );
      }
    } catch (error) {
      alert(
        "❌ Error sending message. Please check your connection."
      );
    }

    setLoading(false);
  }

  return (
    <section
      id="contact"
      className={`
        relative
        overflow-hidden
        border-t
        border-white/10
        bg-[#0a0a0a]
        text-white
      `}
    >
      {/* GRAIN */}
      <div className="absolute inset-0 opacity-[0.07] mix-blend-soft-light pointer-events-none">
        <div className="h-full w-full bg-[url('/textures/dots-overlay.png')]" />
      </div>

      {/* GRID */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-full w-px bg-white/10" />

        <div className="absolute left-[12%] top-0 h-full w-px bg-white/10" />

        <div className="absolute right-[12%] top-0 h-full w-px bg-white/10" />
      </div>

      <div
        className="
          relative
          z-10
          mx-auto
          grid
          min-h-screen
          max-w-[1700px]
          grid-cols-1
          lg:grid-cols-2
        "
      >
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="
            flex
            flex-col
            justify-between
            border-b
            border-white/10
            p-6
            md:p-10
            lg:border-b-0
            lg:border-r
          "
        >
          <div>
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
              <span className="relative z-10">GET IN TOUCH</span>
            </div>

            {/* TITLE */}
            <h2
              className={`
                ${anton.className}
                text-[4rem]
                uppercase
                leading-[0.9]
                tracking-[-0.06em]
                md:text-[5.5rem]
              `}
            >
              LET'S BUILD
              <br />
              SOMETHING
              <br />
              INTELLIGENT.
            </h2>

            {/* SUBTEXT */}
            <p
              className={`
                mt-10
                max-w-lg
                ${inter.className}
                text-lg
                leading-relaxed
                text-white/60
              `}
            >
              Open to collaborations,
              engineering opportunities,
              intelligent systems projects,
              and meaningful conversations.
            </p>
          </div>

          {/* CONTACT INFO */}
          <div className="mt-10 space-y-5">
            {/* EMAIL */}
            <a
              href="mailto:anandubiny@gmail.com"
              className="
                group
                flex
                items-center
                gap-4
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              <Mail size={18} />

              <span
                className={`
                  ${inter.className}
                  text-sm
                  uppercase
                  tracking-[0.2em]
                `}
              >
                anandubiny@gmail.com
              </span>
            </a>

            {/* PHONE */}
            <a
              href="tel:+918590619328"
              className="
                group
                flex
                items-center
                gap-4
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              <Phone size={18} />

              <span
                className={`
                  ${inter.className}
                  text-sm
                  uppercase
                  tracking-[0.2em]
                `}
              >
                +91 8590619328
              </span>
            </a>

            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/anandubiny"
              target="_blank"
              className="
                group
                flex
                items-center
                gap-4
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              <LinkedinIcon size={18} />

              <span
                className={`
                  flex
                  items-center
                  gap-2
                  ${inter.className}
                  text-sm
                  uppercase
                  tracking-[0.2em]
                `}
              >
                LINKEDIN

                <ArrowUpRight
                  size={14}
                  className="
                    transition-transform
                    duration-300
                    group-hover:-translate-y-1
                    group-hover:translate-x-1
                  "
                />
              </span>
            </a>

            {/* INSTAGRAM */}
            <a
              href="https://www.instagram.com/anandubiny_?igsh=MWN3eXVtNm5ud2pmag=="
              target="_blank"
              className="
                group
                flex
                items-center
                gap-4
                text-white/70
                transition-colors
                duration-300
                hover:text-white
              "
            >
              <InstagramIcon size={18} />

              <span
                className={`
                  flex
                  items-center
                  gap-2
                  ${inter.className}
                  text-sm
                  uppercase
                  tracking-[0.2em]
                `}
              >
                INSTAGRAM

                <ArrowUpRight
                  size={14}
                  className="
                    transition-transform
                    duration-300
                    group-hover:-translate-y-1
                    group-hover:translate-x-1
                  "
                />
              </span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.1,
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          viewport={{ once: true }}
          className="
            flex
            flex-col
            justify-center
            p-6
            md:p-10
          "
        >
          {/* ACCORDION HEADER */}
          <button
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="
              group
              flex
              w-full
              items-center
              justify-between
              border-b
              border-white/10
              pb-6
              text-left
            "
          >
            <div>
              <div
                className="
                  mb-2
                  font-mono
                  text-[10px]
                  uppercase
                  tracking-[0.3em]
                  text-white/40
                "
              >
                INITIATE PROTOCOL
              </div>
              <h3
                className={`
                  ${inter.className}
                  text-xl
                  font-light
                  tracking-[-0.02em]
                  text-white/90
                  transition-colors
                  group-hover:text-white
                  md:text-2xl
                `}
              >
                Send an email to collaborate
              </h3>
            </div>

            <div
              className={`
                flex
                h-12
                w-12
                items-center
                justify-center
                border
                border-white/10
                transition-transform
                duration-500
                ease-[0.22,1,0.36,1]
                ${isFormOpen ? "rotate-45" : "rotate-0"}
              `}
            >
              <Plus
                size={20}
                className="
                  text-white/60
                  transition-colors
                  group-hover:text-white
                "
              />
            </div>
          </button>

          {/* ACCORDION CONTENT */}
          <AnimatePresence>
            {isFormOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full overflow-hidden"
              >
                <div className="pt-10 pb-4">
                  <form
                    id="contact-form"
                    onSubmit={handleSubmit}
                    className="w-full space-y-6"
                  >
            {/* NAME */}
            <div>
              <label
                className={`
                  mb-2
                  block
                  ${inter.className}
                  text-[11px]
                  uppercase
                  tracking-[0.25em]
                  text-white/35
                `}
              >
                NAME
              </label>

              <input
                suppressHydrationWarning
                type="text"
                name="name"
                required
                className={`
                  w-full
                  border-b
                  border-white/15
                  bg-transparent
                  pb-3
                  ${inter.className}
                  text-lg
                  text-white
                  outline-none
                  placeholder:text-white/20
                  focus:border-white/40
                `}
                placeholder="Your name"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label
                className={`
                  mb-2
                  block
                  ${inter.className}
                  text-[11px]
                  uppercase
                  tracking-[0.25em]
                  text-white/35
                `}
              >
                EMAIL
              </label>

              <input
                suppressHydrationWarning
                type="email"
                name="email"
                required
                className={`
                  w-full
                  border-b
                  border-white/15
                  bg-transparent
                  pb-3
                  ${inter.className}
                  text-lg
                  text-white
                  outline-none
                  placeholder:text-white/20
                  focus:border-white/40
                `}
                placeholder="Your email"
              />
            </div>

            {/* SUBJECT */}
            <div>
              <label
                className={`
                  mb-2
                  block
                  ${inter.className}
                  text-[11px]
                  uppercase
                  tracking-[0.25em]
                  text-white/35
                `}
              >
                SUBJECT
              </label>

              <input
                suppressHydrationWarning
                type="text"
                name="subject"
                required
                className={`
                  w-full
                  border-b
                  border-white/15
                  bg-transparent
                  pb-3
                  ${inter.className}
                  text-lg
                  text-white
                  outline-none
                  placeholder:text-white/20
                  focus:border-white/40
                `}
                placeholder="Subject"
              />
            </div>

            {/* MESSAGE */}
            <div>
              <label
                className={`
                  mb-2
                  block
                  ${inter.className}
                  text-[11px]
                  uppercase
                  tracking-[0.25em]
                  text-white/35
                `}
              >
                MESSAGE
              </label>

              <textarea
                suppressHydrationWarning
                name="message"
                required
                rows={3}
                className={`
                  w-full
                  resize-none
                  border-b
                  border-white/15
                  bg-transparent
                  pb-3
                  ${inter.className}
                  text-lg
                  text-white
                  outline-none
                  placeholder:text-white/20
                  focus:border-white/40
                `}
                placeholder="Write your message..."
              />
            </div>

            {/* BUTTON */}
            <button
              suppressHydrationWarning
              type="submit"
              disabled={loading}
              className="
                group
                relative
                flex
                w-fit
                items-center
                justify-center
                bg-white
                border border-white
                px-8
                py-3
                text-black
                shadow-[0_4px_0_0_#999999]
                transition-all
                duration-150
                active:translate-y-[4px]
                active:shadow-none
                hover:bg-gray-200
                disabled:opacity-50
                disabled:cursor-not-allowed
                disabled:active:translate-y-0
                disabled:active:shadow-[0_4px_0_0_#999999]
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

              <span className={`relative z-10 flex items-center ${pixelify.className} font-bold text-xl tracking-widest uppercase`}>
                {loading ? "SENDING..." : "SEND"}
              </span>
            </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

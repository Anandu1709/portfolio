"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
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
  variable: "--font-pixel",
});

const skillsData = [
  {
    category: "PROGRAMMING LANGUAGES",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    category: "FRONTEND & WEB",
    skills: ["React", "HTML", "CSS"],
  },
  {
    category: "DATABASES & BACKEND",
    skills: ["MongoDB", "Flask", "REST APIs"],
  },
  {
    category: "AI / ML SYSTEMS",
    skills: [
      "Machine Learning",
      "NLP",
      "RAG",
      "Azure AI",
      "AI Integrations",
    ],
  },
  {
    category: "TOOLS & PLATFORMS",
    skills: ["Git", "GitHub", "Jupyter", "Figma"],
  },
];

const CUBE_SIZE = 0.92;
const GAP = 1.02;

export default function SkillsSection() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let animationId: number;
    let renderer: THREE.WebGLRenderer;
    let disposed = false;

    // Wait for next frame so layout is painted and container has dimensions
    const initTimeout = requestAnimationFrame(() => {
      if (disposed) return;

      const width = mount.clientWidth || 500;
      const height = mount.clientHeight || 500;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
      });

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";

      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
      camera.position.set(6, 5, 8);
      camera.lookAt(0, 0, 0);

      // Stronger lighting so the cube is clearly visible
      scene.add(new THREE.AmbientLight(0xffffff, 1.5));

      const dirLight = new THREE.DirectionalLight(0xffffff, 2.0);
      dirLight.position.set(10, 10, 10);
      scene.add(dirLight);

      const backLight = new THREE.DirectionalLight(0xffffff, 0.8);
      backLight.position.set(-5, -3, -8);
      scene.add(backLight);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      const cubelets: THREE.Mesh[] = [];

      // Visible material — light enough to contrast against the dark bg
      const material = new THREE.MeshStandardMaterial({
        color: 0x222222,
        roughness: 0.2,
        metalness: 0.6,
      });

      const edgeMaterial = new THREE.LineBasicMaterial({
        color: 0xffffff,
        linewidth: 2,
      });

      for (let x = 0; x < 3; x++) {
        for (let y = 0; y < 3; y++) {
          for (let z = 0; z < 3; z++) {
            const geo = new THREE.BoxGeometry(CUBE_SIZE, CUBE_SIZE, CUBE_SIZE);
            const cube = new THREE.Mesh(geo, material);
            cube.position.set(
              (x - 1) * GAP,
              (y - 1) * GAP,
              (z - 1) * GAP
            );

            const edges = new THREE.EdgesGeometry(geo);
            const lines = new THREE.LineSegments(edges, edgeMaterial);
            cube.add(lines);

            rootGroup.add(cube);
            cubelets.push(cube);
          }
        }
      }

      function onScroll() {
        if (!sectionRef.current) return;

        const rect = sectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const scrollableDistance = rect.height - vh;

        const progress = Math.min(
          1,
          Math.max(0, scrollableDistance > 0 ? -rect.top / scrollableDistance : 0)
        );

        rootGroup.rotation.y = progress * Math.PI * 2;
        rootGroup.rotation.x = -0.4 + progress * 1.2;

        cubelets.forEach((cube) => {
          cube.rotation.x = progress * 2;
          cube.rotation.y = progress * 1.5;
        });

        const currentIndex = Math.min(
          skillsData.length - 1,
          Math.floor(progress * skillsData.length)
        );

        setActiveIndex(currentIndex);
      }

      window.addEventListener("scroll", onScroll);

      const resizeObserver = new ResizeObserver(() => {
        if (disposed) return;
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        if (w === 0 || h === 0) return;

        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(mount);

      function animate() {
        if (disposed) return;
        animationId = requestAnimationFrame(animate);
        rootGroup.rotation.y += 0.003;
        renderer.render(scene, camera);
      }

      animate();

      // Store cleanup references on the mount element
      (mount as any).__threeCleanup = () => {
        window.removeEventListener("scroll", onScroll);
        resizeObserver.disconnect();
        cancelAnimationFrame(animationId);
        renderer.dispose();
        if (mount.contains(renderer.domElement)) {
          mount.removeChild(renderer.domElement);
        }
      };
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(initTimeout);
      if ((mount as any).__threeCleanup) {
        (mount as any).__threeCleanup();
      }
    };
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`
        ${anton.variable}
        ${inter.variable}
        ${pixelify.variable}
        relative
        h-[300vh]
        md:h-[250vh]
        bg-[#0a0a0a]
        text-white
      `}
    >
      {/* GRAIN */}
      <div className="absolute inset-0 opacity-[0.07] mix-blend-soft-light pointer-events-none">
        <div className="fixed inset-0 h-full w-full bg-[url('/textures/dots-overlay.png')]" />
      </div>

      {/* OLD GRID LINES REMOVED */}

      {/* STICKY CONTAINER */}
      <div
        className="
          sticky
          top-0
          flex
          h-screen
          w-full
          items-center
          overflow-hidden
          px-4
          md:px-12
        "
      >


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

        {/* CENTER TITLE & LABEL */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 z-10 w-full flex flex-col items-center pointer-events-none">
          {/* LABEL */}
          <div
            className="
              relative
              mb-6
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
            <span className="relative z-10">SKILLS</span>
          </div>

          <h2
            className={`
              ${anton.className}
              text-[2rem]
              sm:text-[2.5rem]
              md:text-[3rem]
              lg:text-[4rem]
              xl:text-[4.5rem]
              text-center
              uppercase
              tracking-wide
              text-white
              leading-none
            `}
          >
            ENGINEERING SYSTEMS THAT
            <br />
            THINK, LEARN, AND EVOLVE.
          </h2>
        </div>

        <div
          className="
            mx-auto
            mt-[20vh]
            md:mt-[32vh]
            grid
            w-full
            max-w-[1700px]
            grid-cols-1
            gap-8
            lg:grid-cols-2
            lg:gap-20
          "
        >
          {/* LEFT CUBE */}
          <div
            className="
              relative
              h-[400px]
              lg:h-[500px]
              w-full
            "
          >
            {/* LABEL REMOVED */}

            {/* PLUS */}
            <div className="absolute left-6 top-1/2 z-20 text-white/50">
              +
            </div>

            <div className="absolute right-6 top-1/2 z-20 text-white/50">
              +
            </div>

            {/* THREE JS CANVAS */}
            <div
              ref={mountRef}
              style={{ width: "100%", height: "100%", position: "relative" }}
            />
          </div>

          {/* RIGHT CONTENT */}
          <div
            className="
              relative
              flex
              h-[400px]
              lg:h-[500px]
              items-center
            "
          >
            <div className="relative w-full">
              {/* SECTION TITLE REMOVED */}

              {/* SKILLS REVEAL */}
              <div className="relative min-h-[300px] lg:min-h-[400px]">
                {skillsData.map((item, index) => (
                  <motion.div
                    key={item.category}
                    initial={false}
                    animate={{
                      opacity: activeIndex === index ? 1 : 0,
                      y: activeIndex === index ? 0 : 40,
                    }}
                    transition={{
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`
                      absolute
                      left-0
                      top-0
                      w-full
                      ${activeIndex === index
                        ? "pointer-events-auto"
                        : "pointer-events-none"
                      }
                    `}
                  >
                    {/* CATEGORY */}
                    <div
                      className="
                        flex
                        items-center
                        gap-4
                      "
                    >
                      <h2
                        className={`
                          ${pixelify.className}
                          text-[1.3rem]
                          uppercase
                          tracking-[0.18em]
                          text-white/85
                          md:text-[2rem]
                        `}
                      >
                        {item.category}
                      </h2>

                      {/* BLINK CURSOR */}
                      <motion.div
                        animate={{
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                        }}
                        className="
                          h-5
                          w-[10px]
                          bg-white
                        "
                      />
                    </div>

                    {/* SKILLS */}
                    <div className="mt-8 space-y-4">
                      {item.skills.map((skill, i) => (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, y: 30 }}
                          animate={{
                            opacity:
                              activeIndex === index
                                ? 1
                                : 0,
                            y:
                              activeIndex === index
                                ? 0
                                : 30,
                          }}
                          transition={{
                            delay: i * 0.08,
                            duration: 0.7,
                          }}
                          className="
                            flex
                            items-center
                            gap-4
                          "
                        >
                          <span className="text-white/30 text-sm">
                            +
                          </span>

                          <span
                            className={`
                              ${pixelify.className}
                              text-xl
                              font-light
                              tracking-widest
                              text-white/70
                              md:text-3xl
                            `}
                          >
                            {skill}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

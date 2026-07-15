import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

/**
 * WebsiteIn60MinutesPro.jsx
 * Studio-grade long-form scroll experience for "Websitein60minutes"
 *
 * Aesthetic: Studio Light & Dark Transition — stark white canvases,
 * deep-gray editorial type, massive fluid spacing, morphing to
 * obsidian slate at the conversion gate.
 *
 * Scroll mechanics: framer-motion useScroll/useTransform drive
 * parallax fades, a simulated horizontal-pin portfolio track, a
 * sticky split-screen philosophy panel, and a background color morph.
 */

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const PROJECTS = [
  {
    id: "aura",
    index: "01",
    name: "AURA",
    tag: "High-End Luxury Minimalist E-Commerce",
    meta: ["Fashion", "Full-Bleed Grid", "0.6s Load"],
    price: "$ 4,200",
  },
  {
    id: "villa-vue",
    index: "02",
    name: "VILLA VUE",
    tag: "Ultra-Premium Editorial Real Estate",
    meta: ["Architecture", "Asymmetric Grid", "0.7s Load"],
    price: "$ 5,800",
  },
  {
    id: "chrono",
    index: "03",
    name: "CHRONO",
    tag: "High-Speed Precision Landing Page",
    meta: ["Performance", "Single Page", "0.4s Load"],
    price: "$ 3,100",
  },
];

const METHODOLOGY = [
  {
    index: "01",
    title: "Pre-Engineered Master Frameworks",
    body: "A vault of studio-grade layout systems, typographic scales, and grid logic — battle-tested across hundreds of premium builds, ready to be tailored to any brand in minutes, not weeks.",
  },
  {
    index: "02",
    title: "Fluid Interaction Injectors",
    body: "Motion primitives — scroll parallax, spring-based hover states, cursor-aware reveals — get woven natively into every build so the finished site feels alive, never templated.",
  },
  {
    index: "03",
    title: "Instant Global Edge Deployment",
    body: "The moment a build is signed off, it ships to a globally distributed edge network — sub-second time-to-first-byte on every continent, from minute one.",
  },
];

/* ------------------------------------------------------------------ */
/*  SECTION 1 — Massive Editorial Hero                                 */
/* ------------------------------------------------------------------ */

function EditorialHero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen w-full flex-col justify-between px-6 pb-10 pt-28 sm:px-12 lg:px-20"
    >
      <motion.div style={{ opacity, y }} className="flex flex-col">
        <span className="inline-block w-fit border border-[#111111]/15 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.3em] text-[#111111]/60">
          [ 60 Minute Launch Engine ]
        </span>

        <h1 className="mt-10 max-w-6xl text-[13vw] font-semibold leading-[0.94] tracking-tight text-[#111111] sm:text-[9vw] lg:text-[7.2rem]">
          Websitein60minutes.
          <br />
          <span className="text-[#111111]/70">High-End Digital</span>
          <br />
          Architecture. Fast.
        </h1>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="flex items-end justify-between gap-8"
      >
        <p className="max-w-sm text-sm font-light leading-relaxed text-[#111111]/50">
          Studio-grade websites, engineered and shipped inside a single
          uninterrupted hour. No templates. No compromises.
        </p>

        <ScrollArrow />
      </motion.div>
    </section>
  );
}

function ScrollArrow() {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-[10px] uppercase tracking-[0.3em] text-[#111111]/40">
        Scroll
      </span>
      <motion.svg
        width="14"
        height="40"
        viewBox="0 0 14 40"
        fill="none"
        animate={{ y: [0, 8, 0], opacity: [0.25, 1, 0.25] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <line
          x1="7"
          y1="0"
          x2="7"
          y2="30"
          stroke="#111111"
          strokeWidth="1"
        />
        <path
          d="M1 24L7 32L13 24"
          stroke="#111111"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 2 — Horizontal Scroll Portfolio Stage (simulated pin)      */
/* ------------------------------------------------------------------ */

function ProjectCard({ project }) {
  return (
    <div className="relative flex h-[70vh] w-[78vw] flex-shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] border border-[#111111]/10 bg-white p-10 shadow-[0_40px_120px_-40px_rgba(17,17,17,0.25)] sm:w-[54vw] lg:w-[38vw]">
      <div className="flex items-start justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#111111]/35">
          {project.index}
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#111111]/35">
          {project.price}
        </span>
      </div>

      {/* Full-bleed aesthetic mockup placeholder */}
      <div className="my-8 grid flex-1 grid-cols-3 gap-3">
        <div className="col-span-2 rounded-2xl bg-gradient-to-br from-[#eeeeee] to-[#dedede]" />
        <div className="flex flex-col gap-3">
          <div className="flex-1 rounded-2xl bg-[#eeeeee]" />
          <div className="flex-1 rounded-2xl bg-[#e3e3e3]" />
        </div>
      </div>

      <div>
        <h3 className="text-3xl font-semibold tracking-tight text-[#111111]">
          {project.name}
        </h3>
        <p className="mt-2 text-sm font-light text-[#111111]/50">
          {project.tag}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.meta.map((m) => (
            <span
              key={m}
              className="rounded-full border border-[#111111]/10 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#111111]/40"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function HorizontalPortfolioStage() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  // Track travels from 0 to roughly -(trackWidth - viewportWidth)
  const x = useTransform(smoothProgress, [0, 1], ["2vw", "-118vw"]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[150vh] w-full bg-[#F9F9FB]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden">
        <motion.div
          style={{ opacity: headingOpacity }}
          className="absolute left-6 top-16 z-10 sm:left-12 lg:left-20"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-[#111111]/40">
            Selected Work
          </span>
          <h2 className="mt-3 max-w-md text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl">
            The Portfolio Stage
          </h2>
        </motion.div>

        <motion.div
          style={{ x }}
          className="flex items-center gap-8 pl-[8vw]"
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 3 — Philosophy & Methodology (sticky split-screen)         */
/* ------------------------------------------------------------------ */

function MethodologyRow({ item, index, total }) {
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ["start 0.85", "start 0.35"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <motion.div
      ref={rowRef}
      style={{ opacity, y }}
      className={`py-16 ${index !== total - 1 ? "border-b border-[#111111]/10" : ""}`}
    >
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#111111]/35">
        {item.index}
      </span>
      <h3 className="mt-5 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl">
        {item.title}
      </h3>
      <p className="mt-6 max-w-lg text-base font-light leading-[1.8] text-[#111111]/50">
        {item.body}
      </p>
    </motion.div>
  );
}

function PhilosophySplit() {
  return (
    <section className="relative flex min-h-screen w-full flex-col bg-[#F9F9FB] px-6 sm:px-12 lg:flex-row lg:px-20">
      {/* Left — sticky panel */}
      <div className="flex lg:h-screen lg:w-2/5 lg:sticky lg:top-0 lg:items-center">
        <div className="py-20 lg:py-0">
          <span className="text-xs uppercase tracking-[0.3em] text-[#111111]/40">
            Our Philosophy
          </span>
          <h2 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight text-[#111111] sm:text-6xl">
            60 Minutes.
            <br />
            No Compromises.
          </h2>
          <p className="mt-8 max-w-sm text-sm font-light leading-relaxed text-[#111111]/45">
            Speed is not a shortcut here — it is the byproduct of a
            relentlessly refined system.
          </p>
        </div>
      </div>

      {/* Right — natural scroll */}
      <div className="lg:w-3/5 lg:py-32 lg:pl-20">
        {METHODOLOGY.map((item, i) => (
          <MethodologyRow
            key={item.index}
            item={item}
            index={i}
            total={METHODOLOGY.length}
          />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 4 — High-Conversion Conversion Gate (color morph)          */
/* ------------------------------------------------------------------ */

function ConversionGate() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.3"],
  });

  const background = useTransform(
    scrollYProgress,
    [0, 1],
    ["#F9F9FB", "#0B0C0E"]
  );
  const color = useTransform(
    scrollYProgress,
    [0, 1],
    ["#111111", "#FFFFFF"]
  );
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <motion.section
      ref={sectionRef}
      style={{ background, color }}
      className="relative flex h-[50vh] w-full flex-col items-center justify-center px-6 text-center"
    >
      <motion.div style={{ opacity, y }} className="flex flex-col items-center">
        <span className="text-xs uppercase tracking-[0.3em] opacity-50">
          Direct Transmission
        </span>
        <h2 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Ready to launch?
          <br />
          Your clock starts now.
        </h2>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="mt-12 rounded-full border border-current px-10 py-4 text-sm font-medium uppercase tracking-[0.2em]"
        >
          [ Transmit Brief ]
        </motion.button>
      </motion.div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/*  ROOT COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function WebsiteIn60MinutesPro() {
  return (
    <div className="min-h-[400vh] w-full overflow-x-hidden bg-[#F9F9FB] font-sans text-[#111111] animate-fade-in">
      <EditorialHero />
      <HorizontalPortfolioStage />
      <PhilosophySplit />
      <ConversionGate />
    </div>
  );
}

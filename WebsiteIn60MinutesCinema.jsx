import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

/**
 * WebsiteIn60MinutesCinema.jsx
 * "Websitein60minutes" — cinematic pixel-scroll production build.
 *
 * Architecture: a single 500vh scroll canvas. Each major section owns
 * its own `useScroll({ target: ref })` progress value scoped to its own
 * scroll range, so transforms react to real pixel position rather than
 * a fake, globally-averaged progress. The portfolio section pins via
 * `sticky top-0 h-screen` while its inner track is horizontally
 * translated from the same scroll progress — an authentic scroll-jack.
 */

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const PROJECTS = [
  {
    id: "villa-vue",
    index: "01",
    kind: "Luxury Real Estate",
    name: "VILLA VUE",
    tag: "Editorial architecture listing deck",
    specs: [
      { label: "Lead Quality", value: "+52%" },
      { label: "Load Time", value: "0.7s" },
      { label: "Build Time", value: "55 min" },
    ],
  },
  {
    id: "aura",
    index: "02",
    kind: "Elite E-Commerce",
    name: "AURA",
    tag: "Minimalist high-fashion interface module",
    specs: [
      { label: "Conversion", value: "+38%" },
      { label: "Load Time", value: "0.6s" },
      { label: "Build Time", value: "47 min" },
    ],
    pricing: [
      { sku: "Cashmere Overcoat", price: "$1,240" },
      { sku: "Silk Tailored Shirt", price: "$380" },
      { sku: "Leather Chelsea Boot", price: "$690" },
    ],
  },
  {
    id: "chrono",
    index: "03",
    kind: "High-Fidelity Product Platform",
    name: "CHRONO",
    tag: "Precision-engineered landing architecture",
    specs: [
      { label: "Time to Interactive", value: "0.4s" },
      { label: "Core Vitals", value: "100/100" },
      { label: "Build Time", value: "39 min" },
    ],
  },
];

const METHODOLOGY_LINES = [
  "Pre-Engineered Layouts",
  "Zero Templates",
  "60 Minute Deployment Gate",
];

/* ------------------------------------------------------------------ */
/*  SECTION 1 — Cinematic Hero (scale-warp + morphing wireframe grid)  */
/* ------------------------------------------------------------------ */

function WireframeGrid({ progress }) {
  const scale = useTransform(progress, [0, 1], [1, 1.9]);
  const rotate = useTransform(progress, [0, 1], [0, 8]);
  const gridOpacity = useTransform(progress, [0, 0.7, 1], [0.35, 0.18, 0]);
  const perspectiveY = useTransform(progress, [0, 1], [0, -60]);

  return (
    <motion.div
      style={{ scale, rotateX: rotate, opacity: gridOpacity, y: perspectiveY }}
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div
        className="h-[140%] w-[140%]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 50%, #000 40%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 50% at 50% 50%, #000 40%, transparent 80%)",
        }}
      />
    </motion.div>
  );
}

function CinematicHero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const headlineOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const headlineScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const badgeOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const badgeY = useTransform(scrollYProgress, [0, 0.5], [0, -40]);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[120vh] w-full flex-col items-center justify-center overflow-hidden bg-[#050505]"
    >
      <WireframeGrid progress={scrollYProgress} />

      {/* Ambient vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 45% at 50% 45%, rgba(255,255,255,0.06) 0%, rgba(5,5,5,0) 70%)",
        }}
      />

      <motion.span
        style={{ opacity: badgeOpacity, y: badgeY }}
        className="relative z-10 mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.1] px-4 py-1.5 text-[11px] uppercase tracking-[0.3em] text-white/60"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
        </span>
        60 Minute Launch Engine
      </motion.span>

      <motion.h1
        style={{ opacity: headlineOpacity, scale: headlineScale }}
        className="relative z-10 max-w-6xl px-6 text-center text-[12vw] font-semibold leading-[0.95] tracking-tight text-white sm:text-[7.5vw] lg:text-[6rem]"
      >
        Websitein60minutes.
        <br />
        <span className="text-white/50">High-End Digital Architecture.</span>
        <br />
        Fast.
      </motion.h1>

      <motion.div
        style={{ opacity: badgeOpacity }}
        className="absolute bottom-10 flex flex-col items-center gap-3 text-white/30"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="h-10 w-px bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 2 — Authentic Horizontal Pin Tracker                       */
/* ------------------------------------------------------------------ */

function SpecRow({ specs }) {
  return (
    <div className="mt-8 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
      {specs.map((s) => (
        <div key={s.label}>
          <div className="font-mono text-xl font-semibold text-white sm:text-2xl">
            {s.value}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/35">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <div className="relative flex h-[82vh] w-[88vw] flex-shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-b from-[#0d0d0d] to-[#050505] p-10 sm:w-[62vw] lg:w-[46vw]">
      <div className="flex items-start justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/35">
            {project.index}
          </span>
          <div className="mt-2 text-[11px] uppercase tracking-[0.2em] text-white/40">
            {project.kind}
          </div>
        </div>
        <span className="text-[11px] uppercase tracking-[0.2em] text-white/25">
          Full-Bleed Showcase
        </span>
      </div>

      {/* Full-bleed imagery / layout simulation */}
      <div className="my-8 grid flex-1 grid-cols-3 gap-3">
        <div className="col-span-2 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.02]" />
        <div className="flex flex-col gap-3">
          <div className="flex-1 rounded-2xl bg-white/[0.06]" />
          <div className="flex-1 rounded-2xl bg-white/[0.04]" />
        </div>
      </div>

      <div>
        <h3 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
          {project.name}
        </h3>
        <p className="mt-3 max-w-md text-sm font-light text-white/45">
          {project.tag}
        </p>

        {project.pricing && (
          <div className="mt-8 flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {project.pricing.map((p) => (
              <div
                key={p.sku}
                className="flex items-center justify-between py-3 text-sm"
              >
                <span className="font-light text-white/60">{p.sku}</span>
                <span className="font-mono text-white/80">{p.price}</span>
              </div>
            ))}
          </div>
        )}

        <SpecRow specs={project.specs} />
      </div>
    </div>
  );
}

function HorizontalPinTracker() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 28,
    mass: 0.5,
  });

  const x = useTransform(smoothProgress, [0, 1], ["0%", "-65%"]);
  const labelOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);

  return (
    <section ref={sectionRef} className="relative h-[200vh] w-full bg-[#050505]">
      <div className="sticky top-0 flex h-screen w-screen items-center overflow-hidden">
        <motion.div
          style={{ opacity: labelOpacity }}
          className="absolute left-6 top-14 z-10 sm:left-12 lg:left-16"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-white/40">
            Selected Work
          </span>
          <h2 className="mt-3 max-w-md text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            The Portfolio Track
          </h2>
        </motion.div>

        <motion.div
          style={{ x }}
          className="flex items-center gap-8 pl-[6vw]"
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
          <div className="w-[6vw] flex-shrink-0" />
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 3 — Methodology Text Reveal Overlay                        */
/* ------------------------------------------------------------------ */

function RevealLine({ text, index, total }) {
  const lineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 0.85", "start 0.5", "start 0.15"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 1, 0.1]);
  const textShadow = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      "0 0 0px rgba(255,255,255,0)",
      "0 0 24px rgba(255,255,255,0.35)",
      "0 0 0px rgba(255,255,255,0)",
    ]
  );

  return (
    <motion.div
      ref={lineRef}
      style={{ opacity, textShadow }}
      className="flex h-[33vh] items-center justify-center px-6 sm:justify-start sm:px-16"
    >
      <span className="font-mono text-xs text-white/30 sm:mr-8">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
      <h3 className="text-center text-4xl font-semibold tracking-tight text-white sm:text-left sm:text-6xl">
        {text}
      </h3>
    </motion.div>
  );
}

function MethodologyReveal() {
  return (
    <section className="relative flex h-[100vh] w-full flex-col justify-center bg-[#050505] py-10">
      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent sm:left-16" />
      {METHODOLOGY_LINES.map((line, i) => (
        <RevealLine
          key={line}
          text={line}
          index={i}
          total={METHODOLOGY_LINES.length}
        />
      ))}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 4 — Call To Action Transition                              */
/* ------------------------------------------------------------------ */

function CTATransition() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.35"],
  });

  const background = useTransform(
    scrollYProgress,
    [0, 1],
    ["#050505", "#000000"]
  );
  const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return (
    <motion.section
      ref={sectionRef}
      style={{ background }}
      className="relative flex h-[80vh] w-full flex-col items-center justify-center px-6 text-center"
    >
      <motion.div style={{ opacity, y }} className="flex flex-col items-center">
        <span className="text-xs uppercase tracking-[0.3em] text-white/40">
          Direct Transmission
        </span>
        <h2 className="mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
          Your clock starts now.
        </h2>

        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 320, damping: 18 }}
          className="mt-12 rounded-full border border-white/30 bg-white/[0.03] px-10 py-4 text-sm font-medium uppercase tracking-[0.2em] text-white backdrop-blur-xl transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
        >
          [ Initiate 60-Min Transmission ]
        </motion.button>
      </motion.div>
    </motion.section>
  );
}

/* ------------------------------------------------------------------ */
/*  ROOT COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function WebsiteIn60MinutesCinema() {
  return (
    <div className="min-h-[500vh] w-full overflow-x-hidden bg-[#050505] text-white">
      <CinematicHero />
      <HorizontalPinTracker />
      <MethodologyReveal />
      <CTATransition />
    </div>
  );
}

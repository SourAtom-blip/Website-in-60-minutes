import React, { useState, useEffect, useRef, useCallback } from "react";

/**
 * SixtyMinWebsites.jsx
 * Ultra-premium landing page for "Website in 60 Minutes"
 *
 * Structured to integrate with GSAP ScrollTrigger + Framer Motion:
 * - Refs are exposed for gsap.context() / ScrollTrigger.create() hookups.
 * - Motion-style state transitions are implemented with CSS transitions
 *   that mirror Framer Motion's variants API (initial/animate/whileHover).
 *
 * Drop-in usage:
 *   import SixtyMinWebsites from "./SixtyMinWebsites";
 *   <SixtyMinWebsites />
 */

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const PORTFOLIO_ITEMS = [
  {
    id: "aura",
    code: "01 / AURA",
    title: "AURA — Luxury E-Commerce",
    tag: "Minimalist Fashion Grid",
    stats: [
      { label: "Conversion Lift", value: "+38%" },
      { label: "Load Time", value: "0.6s" },
      { label: "Build Time", value: "47 min" },
    ],
    palette: "from-[#1a1a1a] via-[#2b241c] to-[#0a0a0a]",
    accent: "#d8b471",
  },
  {
    id: "villa",
    code: "02 / VILLA",
    title: "VILLA — High-End Real Estate",
    tag: "Cinematic Dark Listing Deck",
    stats: [
      { label: "Lead Quality", value: "+52%" },
      { label: "Load Time", value: "0.7s" },
      { label: "Build Time", value: "55 min" },
    ],
    palette: "from-[#0c1418] via-[#111b1f] to-[#050505]",
    accent: "#6fb8c9",
  },
];

const BENTO_PANELS = [
  {
    id: "stack",
    index: "01",
    title: "Lightning Stack",
    body:
      "A library of pre-engineered, modular layout primitives lets our engineers assemble bespoke sites in real time — no starting from a blank canvas, ever.",
    metric: { label: "Avg. Deploy", value: "58:14", unit: "min:sec" },
  },
  {
    id: "physics",
    index: "02",
    title: "Framer Motion Physics",
    body:
      "Every interaction — scroll, hover, tap — is driven by spring physics tuned for a tactile, weighted feel native to each client build.",
    metric: { label: "Spring Stiffness", value: "210", unit: "k/mm" },
  },
  {
    id: "sync",
    index: "03",
    title: "Elite Portfolio Sync",
    body:
      "Directly networked into our master agency partner, americanwebbuilders.com, for overflow capacity and enterprise-grade design QA.",
    metric: { label: "Network Uptime", value: "99.99", unit: "%" },
  },
  {
    id: "optimization",
    index: "04",
    title: "Absolute Optimization",
    body:
      "Every build ships pre-optimized: compressed assets, edge caching, and zero render-blocking scripts baked into the pipeline by default.",
    metric: { label: "Core Vitals", value: "100", unit: "/100" },
  },
];

/* ------------------------------------------------------------------ */
/*  UTIL — countdown clock (60:00 -> 00:00, cinematic operational feel)*/
/* ------------------------------------------------------------------ */

function useCountdownClock(startSeconds = 3600) {
  const [remaining, setRemaining] = useState(startSeconds);

  useEffect(() => {
    const tick = setInterval(() => {
      setRemaining((prev) => (prev <= 0 ? startSeconds : prev - 1));
    }, 1000);
    return () => clearInterval(tick);
  }, [startSeconds]);

  const mins = String(Math.floor(remaining / 60)).padStart(2, "0");
  const secs = String(remaining % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

/* ------------------------------------------------------------------ */
/*  SUB-COMPONENT — Glowing status micro-badge                        */
/* ------------------------------------------------------------------ */

function StatusBadge() {
  return (
    <div
      className="group relative inline-flex items-center gap-2 rounded-full border border-white/[0.08]
                 bg-white/[0.03] px-4 py-1.5 backdrop-blur-xl
                 shadow-[0_0_20px_rgba(216,180,113,0.08)]"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d8b471] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d8b471]" />
      </span>
      <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/70">
        ⚡ Overdrive Delivery Mode Active
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SUB-COMPONENT — Hero Stage                                        */
/* ------------------------------------------------------------------ */

function HeroStage({ heroRef, canvasRef }) {
  return (
    <section
      ref={heroRef}
      data-gsap="hero-stage"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden border-b border-white/[0.05] px-6"
    >
      {/* Scroll-tracked canvas / video mount point for GSAP ScrollTrigger */}
      <canvas
        ref={canvasRef}
        data-scrolltrigger-target="hero-canvas"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
        aria-hidden="true"
      />

      {/* Ambient gradient + grid overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 30%, rgba(216,180,113,0.10) 0%, rgba(5,5,5,0) 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <StatusBadge />

        <h1
          className="mt-8 max-w-5xl text-[13vw] font-semibold leading-[0.95] tracking-tight
                     text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60
                     sm:text-[8vw] lg:text-[6.4vw]"
        >
          Your Premium
          <br />
          Digital Presence.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d8b471] via-[#f0dcae] to-[#d8b471]">
            Engineered in 60 Minutes.
          </span>
        </h1>

        <p className="mt-8 max-w-xl text-balance text-sm font-light leading-relaxed text-white/50 sm:text-base">
          A studio-grade build pipeline that compresses months of agency
          work into a single, uninterrupted hour — without compromising
          craft.
        </p>

        <div className="mt-10 flex items-center gap-4">
          <button
            className="group relative overflow-hidden rounded-full bg-white px-8 py-3.5 text-sm font-medium
                       text-black transition-transform duration-300 ease-out hover:scale-[1.03] active:scale-[0.98]"
          >
            <span className="relative z-10">Start the Clock</span>
          </button>
          <button
            className="rounded-full border border-white/[0.12] px-8 py-3.5 text-sm font-medium text-white/80
                       transition-colors duration-300 hover:border-white/30 hover:text-white"
          >
            View Portfolio
          </button>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 flex flex-col items-center gap-2 text-white/30">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="h-10 w-px animate-pulse bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SUB-COMPONENT — Operational Telemetry Grid                        */
/* ------------------------------------------------------------------ */

function TelemetryGrid() {
  const clock = useCountdownClock(3600);

  const metrics = [
    { label: "Build Runtime", value: clock, unit: "MM:SS", live: true },
    { label: "Pages Shipped", value: "12,940", unit: "TOTAL" },
    { label: "Uptime SLA", value: "99.99", unit: "%" },
    { label: "Avg. Lighthouse", value: "98", unit: "SCORE" },
  ];

  return (
    <section
      data-gsap="telemetry-grid"
      className="relative border-b border-white/[0.05] px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex items-end justify-between border-b border-white/[0.05] pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#d8b471]">
              System Telemetry
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              The 60-Minute Operational Console
            </h2>
          </div>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-white/30 sm:block">
            Live Feed — Node 04-A
          </span>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.05] bg-white/[0.05] lg:grid-cols-4">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="relative flex flex-col justify-between bg-[#0a0a0a] p-8 transition-colors duration-500 hover:bg-[#0d0d0d]"
            >
              {m.live && (
                <span className="absolute right-6 top-6 flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
              )}
              <span className="text-[11px] uppercase tracking-[0.2em] text-white/40">
                {m.label}
              </span>
              <span
                className={`mt-8 font-mono text-4xl font-semibold tabular-nums tracking-tight sm:text-5xl ${
                  m.live ? "text-[#d8b471]" : "text-white"
                }`}
              >
                {m.value}
              </span>
              <span className="mt-2 text-[10px] uppercase tracking-[0.25em] text-white/25">
                {m.unit}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SUB-COMPONENT — Luxury Portfolio Viewport                          */
/* ------------------------------------------------------------------ */

function PortfolioCard({ item, expanded, onToggle }) {
  return (
    <div
      onMouseEnter={() => onToggle(item.id)}
      onMouseLeave={() => onToggle(null)}
      onClick={() => onToggle(expanded ? null : item.id)}
      data-framer-variant={expanded ? "expanded" : "collapsed"}
      className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/[0.06]
                  bg-gradient-to-br ${item.palette}
                  transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]
                  ${expanded ? "lg:flex-[2.2]" : "lg:flex-1"}`}
      style={{ minHeight: expanded ? "560px" : "460px" }}
    >
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

      {/* Corner code */}
      <span className="absolute left-6 top-6 font-mono text-xs uppercase tracking-[0.3em] text-white/50">
        {item.code}
      </span>

      {/* Accent glow ring on hover */}
      <div
        className="pointer-events-none absolute -inset-1 rounded-3xl opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-30"
        style={{ background: item.accent }}
      />

      {/* Mock viewport mesh — simulates a real e-commerce/real-estate layout */}
      <div
        className={`absolute inset-x-6 top-16 grid gap-2 transition-all duration-700
                    ${expanded ? "grid-cols-4 opacity-100" : "grid-cols-3 opacity-70"}`}
      >
        {Array.from({ length: expanded ? 8 : 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[3/4] rounded-lg border border-white/[0.08] bg-white/[0.04] backdrop-blur-sm"
          />
        ))}
      </div>

      {/* Foot content */}
      <div className="absolute inset-x-6 bottom-6 z-10">
        <h3 className="text-2xl font-semibold tracking-tight text-white">
          {item.title}
        </h3>
        <p className="mt-1 text-sm font-light text-white/50">{item.tag}</p>

        <div
          className={`mt-5 grid grid-cols-3 gap-4 overflow-hidden transition-all duration-700
                      ${expanded ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`}
        >
          {item.stats.map((s) => (
            <div key={s.label} className="border-t border-white/[0.1] pt-3">
              <div
                className="font-mono text-lg font-semibold"
                style={{ color: item.accent }}
              >
                {s.value}
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PortfolioViewport() {
  const [expandedId, setExpandedId] = useState(null);

  return (
    <section
      data-gsap="portfolio-viewport"
      className="relative border-b border-white/[0.05] px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex items-end justify-between border-b border-white/[0.05] pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#d8b471]">
              Portfolio Viewport
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Real-Estate &amp; E-Commerce Craft
            </h2>
          </div>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-white/30 sm:block">
            Hover to Expand
          </span>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          {PORTFOLIO_ITEMS.map((item) => (
            <PortfolioCard
              key={item.id}
              item={item}
              expanded={expandedId === item.id}
              onToggle={setExpandedId}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SUB-COMPONENT — Bento Services / Diagnostics Matrix                */
/* ------------------------------------------------------------------ */

function BentoPanel({ panel }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-framer-variant={hovered ? "whileHover" : "initial"}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/[0.06]
                 bg-white/[0.02] p-8 transition-all duration-500 hover:border-white/[0.14] hover:bg-white/[0.04]"
      style={{ minHeight: "300px" }}
    >
      <div
        className="pointer-events-none absolute -inset-24 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 30% 20%, rgba(216,180,113,0.12), transparent 60%)",
        }}
      />

      <div className="relative z-10 flex items-start justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/30">
          {panel.index}
        </span>
        <div
          className={`h-2 w-2 rounded-full transition-all duration-500 ${
            hovered ? "scale-150 bg-[#d8b471]" : "bg-white/20"
          }`}
        />
      </div>

      <div className="relative z-10 mt-8">
        <h3 className="text-xl font-semibold tracking-tight text-white">
          {panel.title}
        </h3>
        <p className="mt-3 text-sm font-light leading-relaxed text-white/45">
          {panel.body}
        </p>
      </div>

      <div className="relative z-10 mt-8 flex items-baseline gap-2 border-t border-white/[0.06] pt-5">
        <span className="font-mono text-2xl font-semibold text-[#d8b471]">
          {panel.metric.value}
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">
          {panel.metric.unit}
        </span>
        <span className="ml-auto text-[10px] uppercase tracking-[0.2em] text-white/25">
          {panel.metric.label}
        </span>
      </div>
    </div>
  );
}

function BentoDiagnostics() {
  return (
    <section
      data-gsap="bento-diagnostics"
      className="relative border-b border-white/[0.05] px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex items-end justify-between border-b border-white/[0.05] pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#d8b471]">
              Diagnostics Matrix
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              The Architecture Behind the Hour
            </h2>
          </div>
          <a
            href="https://americanwebbuilders.com"
            className="hidden text-xs uppercase tracking-[0.2em] text-white/30 underline-offset-4 hover:text-white/60 hover:underline sm:block"
          >
            americanwebbuilders.com ↗
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {BENTO_PANELS.map((panel) => (
            <BentoPanel key={panel.id} panel={panel} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SUB-COMPONENT — Build Request Modal                                */
/* ------------------------------------------------------------------ */

function BuildModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", brand: "" });

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setSubmitted(true);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0a0a0a] p-10
                   shadow-[0_0_80px_rgba(216,180,113,0.08)]"
        data-framer-variant="modal-enter"
      >
        <button
          onClick={onClose}
          className="absolute right-6 top-6 text-white/40 transition-colors hover:text-white"
          aria-label="Close"
        >
          ✕
        </button>

        {!submitted ? (
          <>
            <span className="text-xs uppercase tracking-[0.3em] text-[#d8b471]">
              Direct Transmission
            </span>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">
              Initiate Your 60-Minute Build
            </h3>
            <p className="mt-2 text-sm font-light text-white/45">
              Submit your details — our team locks a build slot and starts the
              clock the moment we confirm.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-sm text-white
                           placeholder:text-white/30 focus:border-[#d8b471]/50 focus:outline-none"
              />
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Work Email"
                className="rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-sm text-white
                           placeholder:text-white/30 focus:border-[#d8b471]/50 focus:outline-none"
              />
              <input
                required
                name="brand"
                value={form.brand}
                onChange={handleChange}
                placeholder="Brand / Business Name"
                className="rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-sm text-white
                           placeholder:text-white/30 focus:border-[#d8b471]/50 focus:outline-none"
              />

              <button
                type="submit"
                className="mt-4 rounded-full bg-white px-8 py-3.5 text-sm font-medium text-black
                           transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                [ INITIATE 60-MINUTE BUILD ]
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#d8b471]/40 bg-[#d8b471]/10">
              <span className="text-2xl text-[#d8b471]">✓</span>
            </div>
            <h3 className="text-xl font-semibold tracking-tight">
              Transmission Received
            </h3>
            <p className="mt-2 max-w-xs text-sm font-light text-white/45">
              A build strategist will confirm your slot within the hour,{" "}
              {form.name.split(" ")[0] || "friend"}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  SUB-COMPONENT — Footer / Transmission Dock                         */
/* ------------------------------------------------------------------ */

function TransmissionDock({ onOpenModal }) {
  return (
    <footer
      data-gsap="transmission-dock"
      className="relative border-t border-white/[0.05] bg-[#050505] px-6 py-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 text-center">
        <span className="text-xs uppercase tracking-[0.3em] text-[#d8b471]">
          Direct Transmission Dock
        </span>
        <h2 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Ready when you are.
          <br />
          <span className="text-white/40">The clock starts on your word.</span>
        </h2>

        <button
          onClick={onOpenModal}
          className="group relative overflow-hidden rounded-full border border-[#d8b471]/40 bg-[#d8b471]/[0.06] px-10 py-4
                     text-sm font-medium uppercase tracking-[0.15em] text-[#d8b471]
                     transition-all duration-300 hover:bg-[#d8b471]/20 hover:text-white"
        >
          [ Initiate 60-Minute Build ]
        </button>

        <div className="mt-10 flex w-full flex-col items-center justify-between gap-6 border-t border-white/[0.05] pt-8 sm:flex-row">
          <span className="text-xs text-white/30">
            © {new Date().getFullYear()} Website in 60 Minutes. All builds final.
          </span>
          <div className="flex gap-6 text-xs text-white/30">
            <a href="https://americanwebbuilders.com" className="hover:text-white/60">
              Agency Network
            </a>
            <a href="#" className="hover:text-white/60">
              Privacy
            </a>
            <a href="#" className="hover:text-white/60">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  ROOT COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function SixtyMinWebsites() {
  const [modalOpen, setModalOpen] = useState(false);
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const rootRef = useRef(null);

  /*
   * GSAP ScrollTrigger integration point.
   * Uncomment and install `gsap` to wire real scroll-linked animation:
   *
   * useEffect(() => {
   *   const ctx = gsap.context(() => {
   *     gsap.to(canvasRef.current, {
   *       scrollTrigger: {
   *         trigger: heroRef.current,
   *         start: "top top",
   *         end: "bottom top",
   *         scrub: true,
   *       },
   *       opacity: 0.1,
   *     });
   *   }, rootRef);
   *   return () => ctx.revert();
   * }, []);
   */

  return (
    <div
      ref={rootRef}
      className="min-h-screen w-full bg-[#050505] font-sans text-white antialiased selection:bg-[#d8b471] selection:text-black"
    >
      <HeroStage heroRef={heroRef} canvasRef={canvasRef} />
      <TelemetryGrid />
      <PortfolioViewport />
      <BentoDiagnostics />
      <TransmissionDock onOpenModal={() => setModalOpen(true)} />

      <BuildModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

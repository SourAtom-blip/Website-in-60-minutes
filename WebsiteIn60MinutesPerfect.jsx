import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * WebsiteIn60MinutesPerfect.jsx
 * "Websitein60minutes" — elite luxury studio showcase.
 * Clean light/gray backdrop, solid natural-scroll layout.
 *
 * No scroll-jacking, no hidden overflow, no giant empty voids —
 * every section is a standard flowing container with
 * `whileInView` reveal animation, Framer Motion hover physics on
 * cards, a live stopwatch in the hero, interactive methodology
 * panels, and an animated light-overlay modal for the build form.
 */

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const PORTFOLIO = [
  {
    id: "villa-vue",
    badge: "Ultra-Modern Real Estate",
    name: "VILLA VUE",
    tag: "High-end architectural property decks with clean spec metrics.",
    accent: "#3E5C4A",
    specs: [
      { label: "Listing Price", value: "$4.2M" },
      { label: "Sq. Ft.", value: "6,400" },
      { label: "Lead Quality", value: "+52%" },
    ],
  },
  {
    id: "aura-mark",
    badge: "High-End Fashion E-Commerce",
    name: "AURA MARK",
    tag: "Minimalist retail interface with elegant font pairings.",
    accent: "#B08D57",
    products: [
      { name: "Cashmere Overcoat", price: "$1,240" },
      { name: "Silk Tailored Shirt", price: "$380" },
      { name: "Leather Chelsea Boot", price: "$690" },
    ],
  },
  {
    id: "chrono",
    badge: "Swiss Watch Platform",
    name: "CHRONO",
    tag: "Sleek luxury product page for precision timepieces.",
    accent: "#1F2937",
    products: [
      { name: "Chrono Automatic 42mm", price: "$5,900" },
      { name: "Titanium Diver GMT", price: "$7,450" },
    ],
  },
];

const METHODOLOGY = [
  {
    index: "01",
    title: "Pre-Engineered Master Frameworks",
    body: "A vault of studio-grade layout systems and grid logic, battle-tested across hundreds of premium builds and ready to be tailored to any brand in minutes.",
  },
  {
    index: "02",
    title: "Real-Time UI Customization Pipeline",
    body: "Live design tokens — color, type, spacing — propagate instantly across every component as your brand identity is dialed in during the build session.",
  },
  {
    index: "03",
    title: "Instant Global Deployment Sync",
    body: "The moment a build is approved, it ships to a globally distributed edge network — sub-second load times on every continent, from minute one.",
  },
];

/* ------------------------------------------------------------------ */
/*  SHARED — Reveal wrapper (natural, scroll-triggered, non-destructive)*/
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay, ease: [0.19, 1, 0.22, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  HOOK — Live luxury stopwatch (60:00.00 counting down)              */
/* ------------------------------------------------------------------ */

function useStopwatch(startCentiseconds = 60 * 60 * 100) {
  const [remaining, setRemaining] = useState(startCentiseconds);

  useEffect(() => {
    const tick = setInterval(() => {
      setRemaining((prev) => (prev <= 0 ? startCentiseconds : prev - 10));
    }, 100);
    return () => clearInterval(tick);
  }, [startCentiseconds]);

  const totalSeconds = Math.floor(remaining / 100);
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  const centis = String(Math.floor((remaining % 100) / 10));

  return { mins, secs, centis };
}

function LiveStopwatchCard() {
  const { mins, secs, centis } = useStopwatch();

  return (
    <div className="flex items-center gap-5 rounded-2xl border border-black/[0.07] bg-white px-6 py-5 shadow-[0_20px_50px_-25px_rgba(17,17,17,0.25)]">
      <div className="relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-black/10">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B08D57] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B08D57]" />
        </span>
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#111111]/40">
          Build Clock — Live
        </span>
        <div className="mt-1 flex items-baseline gap-1 font-mono text-3xl font-semibold tabular-nums tracking-tight text-[#111111] sm:text-4xl">
          <span>{mins}</span>
          <span className="text-[#111111]/30">:</span>
          <span>{secs}</span>
          <span className="text-lg text-[#111111]/40 sm:text-xl">.{centis}</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  NAVBAR                                                             */
/* ------------------------------------------------------------------ */

function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/[0.06] bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <span className="text-lg font-semibold tracking-tight text-[#111111]">
          Websitein60minutes.
        </span>
        <nav className="hidden items-center gap-10 text-sm font-medium text-[#111111]/60 sm:flex">
          <a href="#portfolio" className="transition-colors hover:text-[#111111]">
            Portfolio
          </a>
          <a href="#methodology" className="transition-colors hover:text-[#111111]">
            Methodology
          </a>
          <a href="#cta" className="transition-colors hover:text-[#111111]">
            Start a Build
          </a>
        </nav>
        <a
          href="#cta"
          className="rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.03]"
        >
          Get Started
        </a>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 1 — Premium Hero Stage + Live Overdrive Clock               */
/* ------------------------------------------------------------------ */

function HeroStage() {
  return (
    <section className="w-full bg-gradient-to-b from-[#F7F7F8] to-white">
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-20 sm:pt-28">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.25em] text-[#111111]/60">
            60 Minute Launch Engine — Overdrive Active
          </span>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr,auto] lg:items-end">
          <div>
            <Reveal delay={0.08}>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-[#111111] sm:text-6xl lg:text-7xl">
                Websitein60minutes.
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-[#111111]/55 sm:text-xl">
                High-End Digital Architecture. Engineered and Shipped in 60
                Minutes Flat.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <LiveStopwatchCard />
          </Reveal>
        </div>

        <Reveal delay={0.28}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#cta"
              className="rounded-full bg-[#111111] px-8 py-3.5 text-sm font-medium text-white shadow-[0_8px_30px_rgba(17,17,17,0.15)] transition-transform duration-300 hover:scale-[1.03]"
            >
              Initiate a Build
            </a>
            <a
              href="#portfolio"
              className="rounded-full border border-black/10 px-8 py-3.5 text-sm font-medium text-[#111111] transition-colors duration-300 hover:border-black/25"
            >
              View Portfolio
            </a>
          </div>
        </Reveal>

        {/* Split-screen showcase preview */}
        <Reveal delay={0.36} className="mt-16">
          <div className="grid grid-cols-1 gap-4 overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_30px_80px_-30px_rgba(17,17,17,0.18)] sm:grid-cols-2">
            <div className="flex flex-col justify-between bg-[#111111] p-10 sm:p-12">
              <span className="text-xs uppercase tracking-[0.25em] text-white/40">
                Frame 01 — Real Estate
              </span>
              <div className="my-8 grid grid-cols-3 gap-3">
                <div className="col-span-2 aspect-[4/3] rounded-xl bg-white/[0.08]" />
                <div className="flex flex-col gap-3">
                  <div className="flex-1 rounded-xl bg-white/[0.06]" />
                  <div className="flex-1 rounded-xl bg-white/[0.05]" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white">VILLA VUE</h3>
                <p className="mt-1 text-sm font-light text-white/50">
                  Ultra-modern architectural listing deck
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between p-10 sm:p-12">
              <span className="text-xs uppercase tracking-[0.25em] text-[#111111]/40">
                Frame 02 — E-Commerce
              </span>
              <div className="my-8 grid grid-cols-3 gap-3">
                <div className="col-span-2 aspect-[4/3] rounded-xl bg-[#F1F1F3]" />
                <div className="flex flex-col gap-3">
                  <div className="flex-1 rounded-xl bg-[#F1F1F3]" />
                  <div className="flex-1 rounded-xl bg-[#EAEAEC]" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-[#111111]">
                  AURA MARK
                </h3>
                <p className="mt-1 text-sm font-light text-[#111111]/50">
                  Minimalist luxury fashion storefront
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 2 — Elite Portfolio Matrix                                  */
/* ------------------------------------------------------------------ */

function PortfolioCard({ project, delay }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Reveal delay={delay} className="h-full">
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        tabIndex={0}
        whileHover={{ scale: 1.02 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_10px_40px_-15px_rgba(17,17,17,0.12)] transition-shadow duration-300 hover:shadow-[0_36px_70px_-24px_rgba(17,17,17,0.25)]"
      >
        <div className="p-8 pb-0">
          <div className="flex items-center justify-between">
            <span
              className="rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white"
              style={{ backgroundColor: project.accent }}
            >
              {project.badge}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            <div className="col-span-2 aspect-[4/3] rounded-xl bg-[#F3F3F5]" />
            <div className="flex flex-col gap-2">
              <div className="flex-1 rounded-xl bg-[#F3F3F5]" />
              <div className="flex-1 rounded-xl bg-[#EDEDEF]" />
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-8 pt-6">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-[#111111]">
              {project.name}
            </h3>
            <p className="mt-2 text-sm font-light leading-relaxed text-[#111111]/50">
              {project.tag}
            </p>
          </div>

          {project.products && (
            <div className="mt-6 flex flex-col divide-y divide-black/[0.06] border-y border-black/[0.06]">
              {project.products.map((p) => (
                <div
                  key={p.name}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <span className="font-light text-[#111111]/70">
                    {p.name}
                  </span>
                  <span className="font-mono text-[#111111]">{p.price}</span>
                </div>
              ))}
            </div>
          )}

          {project.specs && (
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-black/[0.06] pt-5">
              {project.specs.map((s) => (
                <div key={s.label}>
                  <div className="text-lg font-semibold text-[#111111]">
                    {s.value}
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#111111]/40">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Hover overlay blur + sliding micro-badge */}
        <motion.div
          initial={false}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 flex items-end justify-center bg-white/40 backdrop-blur-md"
        >
          <motion.div
            initial={false}
            animate={{ y: hovered ? 0 : 24, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white shadow-[0_10px_30px_rgba(17,17,17,0.3)]"
          >
            [ View Real-Time Build ]
          </motion.div>
        </motion.div>
      </motion.div>
    </Reveal>
  );
}

function PortfolioShowcase() {
  return (
    <section id="portfolio" className="w-full bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#111111]/40">
            Selected Work
          </span>
          <h2 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl">
            The Elite Portfolio Matrix
          </h2>
          <p className="mt-4 max-w-lg text-base font-light text-[#111111]/50">
            Three builds. Three industries. One relentless one-hour
            standard.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PORTFOLIO.map((project, i) => (
            <PortfolioCard key={project.id} project={project} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 3 — 60-Minute Methodology Bento Layer                       */
/* ------------------------------------------------------------------ */

function MethodologyBox({ item, delay, active, onActivate, onDeactivate }) {
  return (
    <Reveal delay={delay} className="h-full">
      <motion.div
        onMouseEnter={onActivate}
        onMouseLeave={onDeactivate}
        onClick={onActivate}
        tabIndex={0}
        role="button"
        animate={{
          opacity: active ? 1 : 0.75,
          scale: active ? 1.02 : 1,
          y: active ? -6 : 0,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="flex h-full cursor-pointer flex-col rounded-3xl border border-black/[0.04] bg-white p-10 shadow-[0_10px_30px_-18px_rgba(17,17,17,0.15)]"
      >
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#111111]/35">
          {item.index}
        </span>
        <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#111111]">
          {item.title}
        </h3>
        <p className="mt-4 text-sm font-light leading-relaxed text-[#111111]/50">
          {item.body}
        </p>
        <motion.div
          initial={false}
          animate={{ width: active ? "100%" : "24px" }}
          transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
          className="mt-8 h-px bg-[#111111]/20"
        />
      </motion.div>
    </Reveal>
  );
}

function MethodologySection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="methodology" className="w-full bg-[#F7F7F8] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#111111]/40">
            The 60-Minute Methodology
          </span>
          <h2 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-[#111111] sm:text-5xl">
            How We Build This Fast
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {METHODOLOGY.map((item, i) => (
            <MethodologyBox
              key={item.index}
              item={item}
              delay={i * 0.08}
              active={activeIndex === i}
              onActivate={() => setActiveIndex(i)}
              onDeactivate={() => {}}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  MODAL — Animated light-overlay build form                          */
/* ------------------------------------------------------------------ */

function BuildModal({ open, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", brand: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setSubmitted(true);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 px-6 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-10 shadow-[0_40px_100px_-30px_rgba(17,17,17,0.35)]"
          >
            <button
              onClick={onClose}
              className="absolute right-6 top-6 text-[#111111]/40 transition-colors hover:text-[#111111]"
              aria-label="Close"
            >
              ✕
            </button>

            {!submitted ? (
              <>
                <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#111111]/40">
                  System Dock
                </span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#111111]">
                  Initiate Your 60-Minute Build
                </h3>
                <p className="mt-2 text-sm font-light text-[#111111]/50">
                  Submit your details — a strategist locks your build slot
                  the moment we confirm.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className="rounded-xl border border-black/10 bg-[#F7F7F8] px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#111111]/35 focus:border-[#111111]/40 focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Work Email"
                    className="rounded-xl border border-black/10 bg-[#F7F7F8] px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#111111]/35 focus:border-[#111111]/40 focus:outline-none"
                  />
                  <input
                    required
                    name="brand"
                    value={form.brand}
                    onChange={handleChange}
                    placeholder="Brand / Business Name"
                    className="rounded-xl border border-black/10 bg-[#F7F7F8] px-4 py-3.5 text-sm text-[#111111] placeholder:text-[#111111]/35 focus:border-[#111111]/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="mt-2 rounded-full bg-[#111111] px-8 py-3.5 text-sm font-medium text-white transition-transform duration-300 hover:scale-[1.02]"
                  >
                    [ Initiate 60-Minute Build ]
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-col items-center py-6 text-center">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#111111]/15 bg-[#F7F7F8]">
                  <span className="text-2xl text-[#111111]">✓</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-[#111111]">
                  Transmission Received
                </h3>
                <p className="mt-2 max-w-xs text-sm font-light text-[#111111]/50">
                  A build strategist will confirm your slot within the
                  hour, {form.name.split(" ")[0] || "friend"}.
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 4 — System Dock & Call To Action                           */
/* ------------------------------------------------------------------ */

function SystemDock({ onOpenModal }) {
  return (
    <section id="cta" className="w-full bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="flex flex-col items-center overflow-hidden rounded-3xl border border-black/[0.06] bg-[#111111] p-10 text-center sm:p-16">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-white/40">
              System Dock
            </span>
            <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Ready to launch? Your clock starts now.
            </h2>
            <p className="mt-6 max-w-lg text-sm font-light leading-relaxed text-white/50">
              A strategist confirms your 60-minute slot within the hour.
              For overflow capacity and enterprise QA, our builds sync
              directly with our extended agency network at{" "}
              <a
                href="https://americanwebbuilders.com"
                className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                americanwebbuilders.com
              </a>
              .
            </p>

            <motion.button
              onClick={onOpenModal}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="mt-10 rounded-full bg-white px-10 py-4 text-sm font-medium uppercase tracking-[0.15em] text-[#111111] shadow-[0_20px_50px_-20px_rgba(255,255,255,0.4)]"
            >
              [ Initiate 60-Minute Build ]
            </motion.button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="w-full border-t border-black/[0.06] bg-white py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
        <span className="text-sm font-medium text-[#111111]">
          Websitein60minutes.
        </span>
        <span className="text-xs text-[#111111]/40">
          © {new Date().getFullYear()} Websitein60minutes. All builds final.
        </span>
        <div className="flex gap-6 text-xs text-[#111111]/40">
          <a
            href="https://americanwebbuilders.com"
            className="hover:text-[#111111]/70"
          >
            Agency Network
          </a>
          <a href="#" className="hover:text-[#111111]/70">
            Privacy
          </a>
          <a href="#" className="hover:text-[#111111]/70">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  ROOT COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function WebsiteIn60MinutesPerfect() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="w-full bg-white font-sans text-[#111111] antialiased">
      <Navbar />
      <HeroStage />
      <PortfolioShowcase />
      <MethodologySection />
      <SystemDock onOpenModal={() => setModalOpen(true)} />
      <Footer />
      <BuildModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useMotionValue, useInView, animate, AnimatePresence, MotionConfig } from "framer-motion";
import { ArrowUpRight, Check, Menu, X } from "lucide-react";

/**
 * WebsiteIn60MinutesUltimate.jsx
 * "Website in 60 Minutes" — minimalist, editorial single-page site.
 *
 * Inspired by the general aesthetic of ultra-minimal creative-developer
 * portfolios: huge stacked typography filling the viewport, generous
 * whitespace, a single understated CTA, thin hairline dividers instead
 * of boxed cards, and a plain "Works" list rather than a card grid.
 * (Original content/copy throughout — not a clone of any one site.)
 */

const INK = "#111111";
const PAPER = "#FAFAF8";
const LINE = "rgba(17,17,17,0.1)";
const MUTE = "rgba(17,17,17,0.45)";
const ACCENTS = ["#B8763F", "#3D5A80", "#5B4B8A", "#3E7C5A", "#A85074"];

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "works", label: "Works" },
  { id: "packages", label: "Packages" },
  { id: "contact", label: "Contact" },
];

const WORKS = [
  {
    id: "obsidian-residences",
    index: "01",
    name: "Obsidian Residences",
    kind: "Real Estate",
    year: "2026",
    tag: "A scroll-scrubbed cinematic villa walkthrough with a full spec grid and lead-capture form.",
    screenshot: "/portfolio/catalog-king.png",
    domain: "luxury-real-estate-sit.vercel.app",
    specs: [
      { label: "Living Space", value: "8,500 sq ft" },
      { label: "Garage", value: "4-Car Underground" },
      { label: "Motion Engine", value: "Scroll-Scrub Video" },
      { label: "Build Time", value: "58 min" },
    ],
  },
  {
    id: "noir",
    index: "02",
    name: "NOIR",
    kind: "E-Commerce",
    year: "2026",
    tag: "A matte-black atelier storefront with a full catalog, cart, and checkout flow.",
    screenshot: "/portfolio/catalog-airi.png",
    dimScreenshot: true,
    domain: "luxury-e-commerce-design-eight.vercel.app",
    specs: [
      { label: "Catalog Size", value: "40+ SKUs" },
      { label: "Checkout", value: "Full Cart Flow" },
      { label: "Motion Engine", value: "Category Orbs" },
      { label: "Build Time", value: "52 min" },
    ],
  },
];

const PROCESS = [
  {
    index: "01",
    title: "You Book the Slot",
    desc: "Pick an open 60-minute window and answer a short brief — what you sell, who you sell it to, and what a win looks like for you.",
  },
  {
    index: "02",
    title: "We Build Live, With You Watching",
    desc: "Layout, copy, and motion get assembled on the call. You react in real time, we adjust in real time — no revision queue, no waiting three days for a reply.",
  },
  {
    index: "03",
    title: "You Leave With a Live URL",
    desc: "Domain connected, assets compressed, animations wired in, and the whole thing pushed to production edge servers before the hour is out.",
  },
];

const TESTIMONIALS = [
  {
    quote: "The scroll-scrubbed video walkthrough was the exact thing our previous agency said couldn't be done in our budget. It shipped in an hour.",
    name: "Obsidian Residences",
    role: "Real Estate Client",
    avatar: "/portfolio/catalog-king.png",
  },
  {
    quote: "We wanted an Apple-grade storefront without an Apple-grade timeline. NOIR went from brief to live build the same afternoon.",
    name: "NOIR",
    role: "E-Commerce Client",
    avatar: "/portfolio/catalog-airi.png",
  },
];

// Our own copy for the sticky-pinned word-cycle scroll section — a
// generic, widely-used technique (one giant word per screen, color
// shifts as you scroll), implemented fresh with original words.
const SCROLL_WORDS = [
  { word: "Idea", color: "#B8763F" },
  { word: "Built", color: "#3D5A80" },
  { word: "Live", color: "#3E7C5A" },
  { word: "Yours", color: "#A85074" },
];

const PACKAGES = [
  {
    id: "launch",
    name: "Launch",
    price: 1900,
    tag: "One page. One hour. Zero fuss.",
    features: ["Single-page build", "Mobile-first grid", "Live in 60 minutes"],
    thumb: "/portfolio/catalog-lezada.png",
  },
  {
    id: "growth",
    name: "Growth",
    price: 4800,
    tag: "Full catalogs, listings, and custom motion.",
    features: ["Everything in Launch", "Full catalog system", "Custom animations"],
    highlighted: true,
    thumb: "/portfolio/catalog-ilearts.png",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    tag: "Dedicated strategist, dedicated timeline.",
    features: ["Everything in Growth", "Dedicated strategist", "Priority deployment"],
    thumb: "/portfolio/catalog-secl.png",
  },
];

/* ------------------------------------------------------------------ */
/*  SHARED                                                             */
/* ------------------------------------------------------------------ */
/*  CUSTOM CURSOR — dot + trailing ring, expands over interactive els   */
/* ------------------------------------------------------------------ */

function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setHidden(false);
      const labelEl = e.target.closest("[data-cursor-text]");
      const el = labelEl || e.target.closest("a, button, [role='button']");
      setHovering(Boolean(el));
      setLabel(labelEl ? labelEl.getAttribute("data-cursor-text") : "");
    };
    const leave = () => setHidden(true);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, []);

  const expanded = hovering && label;

  return (
    <div className="pointer-events-none fixed inset-0 z-[400] hidden sm:block" style={{ visibility: hidden ? "hidden" : "visible" }}>
      <motion.div
        className="absolute rounded-full"
        style={{ background: "#B8763F" }}
        animate={{ x: pos.x - 3, y: pos.y - 3, width: 6, height: 6, opacity: expanded ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 900, damping: 60, mass: 0.2 }}
      />
      <motion.div
        className="absolute rounded-full border"
        style={{ borderColor: "rgba(17,17,17,0.35)" }}
        animate={{
          x: pos.x - (hovering ? 24 : 14),
          y: pos.y - (hovering ? 24 : 14),
          width: hovering ? 48 : 28,
          height: hovering ? 48 : 28,
          opacity: expanded ? 0 : hovering ? 0.9 : 0.5,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      />
      <motion.div
        className="absolute flex items-center justify-center whitespace-nowrap rounded-full text-[11px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm"
        style={{
          background: "linear-gradient(135deg, #B8763F, #A85074)",
          boxShadow: "0 8px 24px rgba(184,118,63,0.35)",
        }}
        animate={{
          x: pos.x - 40,
          y: pos.y - 25,
          width: expanded ? 80 : 0,
          height: expanded ? 50 : 0,
          opacity: expanded ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
      >
        {label}
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  INTRO LOADER — brief curtain wipe on first paint                    */
/* ------------------------------------------------------------------ */

function IntroLoader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setPct(Math.round(v)),
      onComplete: () => setDone(true),
    });
    return () => controls.stop();
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center gap-4"
          style={{ background: "#050505" }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
        >
          <motion.span
            className="font-display text-2xl font-medium text-white"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5 }}
          >
            Website in 60 Minutes
          </motion.span>
          <div className="h-px w-32 overflow-hidden bg-white/15">
            <motion.div
              className="h-full"
              style={{ backgroundImage: "linear-gradient(90deg, #B8763F, #A85074)", width: `${pct}%` }}
            />
          </div>
          <span className="text-xs tabular-nums tracking-widest text-white/50">{pct}%</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/*  SIDE DOTS — fixed section-index navigation, desktop only            */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/*  ACTIVITY TOAST — occasional social-proof notification               */
/* ------------------------------------------------------------------ */

const ACTIVITY_MESSAGES = [
  "Someone just booked a Growth slot",
  "A Launch build started 8 minutes ago",
  "NOIR shipped an update this week",
  "3 builds completed today",
  "Obsidian Residences hit 12k views this month",
];

function ActivityToast() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    let hideTimer;
    const show = () => {
      setVisible(true);
      hideTimer = setTimeout(() => setVisible(false), 5000);
    };
    const showTimer = setTimeout(show, 4000);
    const cycleTimer = setInterval(() => {
      setIndex((i) => (i + 1) % ACTIVITY_MESSAGES.length);
      show();
    }, 16000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
      clearInterval(cycleTimer);
    };
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 left-6 z-30 flex items-center gap-3 rounded-full py-3 pl-4 pr-3 shadow-xl"
          style={{ background: INK }}
          initial={{ opacity: 0, y: 20, x: -10 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: "#3E7C5A" }} />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "#3E7C5A" }} />
          </span>
          <span className="text-xs font-medium text-white">{ACTIVITY_MESSAGES[index]}</span>
          <button onClick={() => setDismissed(true)} className="ml-1 shrink-0 text-white/40 transition-colors hover:text-white/80" aria-label="Dismiss">
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SideDots() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 lg:flex">
      {NAV_LINKS.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
          }}
          data-cursor-text={link.label}
          className="group flex items-center gap-3"
        >
          <span
            className="rounded-full ring-1 ring-white/40 transition-all duration-300"
            style={{
              width: active === link.id ? 10 : 6,
              height: active === link.id ? 10 : 6,
              background: active === link.id ? "#B8763F" : "rgba(17,17,17,0.25)",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.5)",
            }}
          />
        </a>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MAGNETIC — wraps a button/link so it gently pulls toward the cursor */
/* ------------------------------------------------------------------ */

function Magnetic({ children, className = "" }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  };
  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x, y }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  COUNT-UP STAT — animates a number from 0 once it enters view        */
/* ------------------------------------------------------------------ */

function CountUpStat({ target, suffix = "", decimals = 0, thousands = false }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const format = (v) => (thousands ? Math.round(v).toLocaleString("en-US") : v.toFixed(decimals));
  const [text, setText] = useState(format(0));

  useMotionValueEvent(count, "change", (v) => setText(format(v)));

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(count, target, { duration: 1.4, ease: [0.16, 1, 0.3, 1] });
    return controls.stop;
  }, [isInView]);

  return (
    <span ref={ref}>
      {text}
      {suffix}
    </span>
  );
}

function RevealImage({ src, alt = "", className = "" }) {
  return (
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      initial={{ scale: 1.15, opacity: 0.4 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    />
  );
}

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  NAVIGATION — minimal corner marks, no boxed header bar               */
/* ------------------------------------------------------------------ */

function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNav = useCallback((e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <header
        className="fixed left-0 top-0 z-50 flex w-full items-center justify-between px-6 py-5 backdrop-blur-md sm:px-10"
        style={{ background: "rgba(10,10,10,0.75)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] origin-left"
          style={{ scaleX: barScale, width: "100%", backgroundImage: "linear-gradient(90deg, #B8763F, #A85074, #5B4B8A)" }}
        />
        <a
          href="#home"
          onClick={(e) => handleNav(e, "home")}
          className="text-sm font-semibold tracking-tight text-white"
        >
          Website in 60 Minutes
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.slice(1).map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNav(e, link.id)}
              className="group relative text-sm text-white transition-opacity duration-200"
              style={{ opacity: active === link.id ? 1 : 0.45 }}
            >
              {link.label}
              <span
                className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100"
                style={{ transform: active === link.id ? "scaleX(1)" : undefined }}
              />
            </a>
          ))}
        </nav>

        <a
          href="#packages"
          onClick={(e) => handleNav(e, "packages")}
          className="hidden rounded-full px-5 py-2 text-sm font-semibold text-white shadow-md shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30 md:inline-block"
          style={{ backgroundImage: "linear-gradient(90deg, #B8763F, #A85074)" }}
        >
          Book
        </a>

        <button onClick={() => setMenuOpen((v) => !v)} className="text-white md:hidden" aria-label="Menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed left-0 right-0 top-[72px] z-40 border-t px-6 py-6 md:hidden"
            style={{ background: PAPER, borderColor: LINE }}
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.slice(1).map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNav(e, link.id)}
                  className="rounded-md px-2 py-3 text-base"
                  style={{ color: INK }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 1 — Hero: huge stacked typography, whitespace, one CTA      */
/* ------------------------------------------------------------------ */

function HeroStage() {
  const heroMute = "rgba(255,255,255,0.55)";
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [hintPos, setHintPos] = useState(null);
  const [inHero, setInHero] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setHasScrolled(p > 0.02);
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
    setHintPos({ x: e.clientX, y: e.clientY });
    setInHero(true);
  };
  const spotBackground = useTransform([spotX, spotY], ([sx, sy]) => `radial-gradient(circle at ${sx}% ${sy}%, rgba(184,118,63,0.18), transparent 45%)`);

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setInHero(true)}
      onMouseLeave={() => setInHero(false)}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden px-6 pb-32 pt-20 sm:px-10"
      style={{ background: "#050505" }}
    >
      <motion.div className="absolute inset-0" style={{ background: spotBackground }} />
      <div
        className="absolute -left-32 -top-32 h-[32rem] w-[32rem] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #B8763F, transparent 70%)" }}
      />
      <div
        className="absolute -right-40 top-1/3 h-[36rem] w-[36rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #5B4B8A, transparent 70%)" }}
      />
      <div
        className="absolute bottom-[-10rem] left-1/3 h-[30rem] w-[30rem] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, #3D5A80, transparent 70%)" }}
      />
      <motion.div className="absolute inset-0 grid grid-cols-3 opacity-[0.16] blur-[1px] grayscale sm:grid-cols-5" style={{ y: parallaxY }}>
        {CATALOG_IMAGES.map((src, i) => (
          <motion.div
            key={src}
            className="relative aspect-square overflow-hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: i * 0.025, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </motion.div>
        ))}
      </motion.div>
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(5,5,5,0.6) 0%, rgba(5,5,5,0.75) 55%, rgba(5,5,5,0.96) 100%)" }} />

      {hintPos && (
        <motion.span
          className="pointer-events-none fixed z-20 hidden items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white sm:flex"
          style={{ left: hintPos.x + 20, top: hintPos.y - 12, background: "rgba(17,17,17,0.7)", backdropFilter: "blur(6px)" }}
          animate={{ opacity: inHero && !hasScrolled ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          Scroll to explore ↓
        </motion.span>
      )}

      <div className="relative z-10">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#B8763F" }}>
            Web Studio · 2026
          </span>
        </Reveal>

        <h1
          className="font-display mt-6 font-medium leading-[0.88] tracking-tight text-white"
          style={{ fontSize: "clamp(3rem, 13vw, 11rem)" }}
        >
          <Reveal delay={0.05}>
            <div>Website</div>
          </Reveal>
          <Reveal delay={0.16}>
            <div>in</div>
          </Reveal>
          <Reveal delay={0.27}>
            <div
              style={{
                backgroundImage: "linear-gradient(90deg, #B8763F, #A85074, #5B4B8A)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              60 Minutes
            </div>
          </Reveal>
        </h1>

        <Reveal delay={0.32} className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-base" style={{ color: heroMute }}>
            Real estate and e-commerce websites, hand-coded and shipped inside a single hour.
          </p>
          <Magnetic className="inline-block">
            <a
              href="#packages"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-black/20 transition-all duration-300 hover:shadow-lg hover:shadow-black/30"
              style={{ backgroundImage: "linear-gradient(90deg, #B8763F, #A85074)" }}
            >
              Book Your Build
              <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 1.5 — Sticky-pinned scroll word-cycle                       */
/*  One giant word fills the screen at a time; the section is pinned    */
/*  for exactly (words.length - 1) viewport-heights of scroll, so the   */
/*  pin releases the instant the last word finishes — no dead space.    */
/* ------------------------------------------------------------------ */

// Real website-design screenshots, cycled fast behind the words — a
// quick "catalog" flicker of actual work rather than a plain void.
const CATALOG_IMAGES = [
  "/portfolio/catalog-ctr.png",
  "/portfolio/catalog-lagom.png",
  "/portfolio/catalog-shader.png",
  "/portfolio/catalog-secl.png",
  "/portfolio/catalog-cocoon.png",
  "/portfolio/catalog-king.png",
  "/portfolio/catalog-fuego.png",
  "/portfolio/catalog-desart.png",
  "/portfolio/catalog-roco.png",
  "/portfolio/catalog-vault.png",
  "/portfolio/catalog-airi.png",
  "/portfolio/catalog-ilearts.png",
  "/portfolio/catalog-lezada.png",
];

function CatalogBackground({ scrollYProgress }) {
  const [active, setActive] = useState(0);
  const visible = CATALOG_IMAGES.slice(0, 6);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(visible.length - 1, Math.floor(p * visible.length));
    setActive((prev) => (prev !== next ? next : prev));
  });

  return (
    <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-1 bg-black p-1">
      {visible.map((src, i) => (
        <div key={src} className="relative h-full w-full overflow-hidden bg-black">
          <img src={src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-contain" />
          <motion.div
            className="absolute inset-0"
            animate={{ background: i === active ? "rgba(5,5,5,0.15)" : "rgba(250,250,248,0.9)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      ))}
    </div>
  );
}

function ScrollWordCycle() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ height: `${SCROLL_WORDS.length * 65}vh` }}
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-6">
        <CatalogBackground scrollYProgress={scrollYProgress} />
        {SCROLL_WORDS.map((entry, i) => {
          const seg = 1 / SCROLL_WORDS.length;
          const start = i * seg;
          const end = start + seg;
          const fadeIn = start + seg * 0.15;
          const fadeOut = end - seg * 0.15;
          return <WordFrame key={entry.word} entry={entry} scrollYProgress={scrollYProgress} start={start} fadeIn={fadeIn} fadeOut={fadeOut} end={end} />;
        })}
      </div>
    </section>
  );
}

function WordFrame({ entry, scrollYProgress, start, fadeIn, fadeOut, end }) {
  const opacity = useTransform(scrollYProgress, [start, fadeIn, fadeOut, end], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [start, fadeIn, fadeOut, end], [0.85, 1, 1, 1.1]);

  return (
    <motion.h2
      style={{ opacity, scale, color: entry.color, fontSize: "clamp(4rem, 18vw, 16rem)" }}
      className="absolute font-semibold tracking-tight"
    >
      {entry.word}
    </motion.h2>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 2 — About: one long editorial statement, no card grid       */
/* ------------------------------------------------------------------ */

function AboutSection() {
  return (
    <section
      id="about"
      className="w-full px-6 py-20 sm:px-10"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: ACCENTS[0] }}>
              About
            </span>
            <h2 className="font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl" style={{ color: INK }}>
              No Renders. Live Builds.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-2xl text-2xl font-normal leading-snug" style={{ color: INK }}>
              We don't show renders. Obsidian Residences and NOIR — shown below — are live,
              deployed, and running today. Speed is a byproduct of a relentlessly refined
              system, not a shortcut on quality. Every build is hand-coded, animated with
              real scroll physics, and shipped to production before the hour is up.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.14} className="relative order-first aspect-[16/10] w-full overflow-hidden rounded-md lg:order-none">
          <RevealImage src="/portfolio/catalog-lagom.png" className="h-full w-full object-cover object-top" />
        </Reveal>
      </div>

      <Reveal delay={0.16} className="mt-14 grid grid-cols-3 gap-6 border-t pt-10 sm:gap-10" style={{ borderColor: LINE }}>
        {[
          { target: 60, suffix: "min", decimals: 0, label: "Avg. Build" },
          { target: 0.4, suffix: "s", decimals: 1, label: "Load Time" },
          { target: 100, suffix: "", decimals: 0, label: "Lighthouse" },
        ].map((s, i) => (
          <div key={s.label}>
            <div className="text-3xl font-semibold sm:text-4xl" style={{ color: ACCENTS[i % ACCENTS.length] }}>
              <CountUpStat target={s.target} suffix={s.suffix} decimals={s.decimals} />
            </div>
            <div className="mt-1 text-xs uppercase tracking-wide" style={{ color: MUTE }}>
              {s.label}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 3 — Works: plain list, expands on click, no boxed cards      */
/* ------------------------------------------------------------------ */

function WorkRow({ item, delay, accent, onOpen }) {
  return (
    <Reveal delay={delay} className="group relative border-t py-12" style={{ borderColor: LINE }}>
      <div
        className="pointer-events-none absolute -inset-y-0 -left-6 -right-6 -translate-x-full overflow-hidden transition-transform duration-500 ease-out group-hover:translate-x-0 sm:-left-10 sm:-right-10"
        style={{ background: `linear-gradient(90deg, ${accent}33, ${accent}10 60%, transparent 90%)` }}
      />
      <span
        className="font-display pointer-events-none absolute -top-6 right-0 select-none text-[8rem] font-medium leading-none sm:text-[11rem]"
        style={{ color: INK, opacity: 0.04 }}
      >
        {item.index}
      </span>
      <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-14">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md shadow-xl shadow-black/10" data-cursor-text="View">
          <RevealImage
            src={item.screenshot}
            alt={item.name}
            className={`h-full w-full object-cover object-top ${item.dimScreenshot ? "opacity-40 blur-[1px]" : ""}`}
          />
          {item.dimScreenshot && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <span className="text-2xl font-semibold text-white">{item.name}</span>
            </div>
          )}
          <span
            className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white"
            style={{ background: accent }}
          >
            {item.kind}
          </span>
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex items-baseline gap-4">
            <span className="text-sm" style={{ color: MUTE }}>
              {item.index}
            </span>
            <span className="text-3xl font-semibold sm:text-4xl" style={{ color: INK }}>
              {item.name}
            </span>
            <span className="text-sm" style={{ color: MUTE }}>
              {item.year}
            </span>
          </div>

          <p className="mt-4 max-w-md text-base" style={{ color: MUTE }}>
            {item.tag}
          </p>

          <Magnetic className="mt-6 inline-block">
            <button
              onClick={() => onOpen(item)}
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md shadow-black/20 transition-all duration-300 hover:shadow-lg hover:shadow-black/30"
              style={{ background: accent }}
            >
              View Case Study
              <ArrowUpRight size={14} />
            </button>
          </Magnetic>
        </div>
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/*  WORK CASE STUDY — full-screen overlay with hero, specs, gallery      */
/* ------------------------------------------------------------------ */

function WorkCaseStudy({ item, onClose, onNavigate }) {
  const currentIndex = WORKS.findIndex((w) => w.id === item.id);
  const nextItem = WORKS[(currentIndex + 1) % WORKS.length];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(nextItem);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onNavigate, nextItem]);

  return (
    <motion.div
      className="fixed inset-0 z-[250] overflow-y-auto"
      style={{ background: PAPER }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.button
        onClick={onClose}
        className="fixed right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full shadow-lg"
        style={{ background: INK }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        aria-label="Close case study"
      >
        <X size={18} className="text-white" />
      </motion.button>

      <motion.div
        key={item.id}
        className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[16/7]"
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src={item.screenshot} alt={item.name} loading="lazy" className="h-full w-full object-cover object-top" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(5,5,5,0.1) 0%, rgba(5,5,5,0.75) 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-10 sm:px-10">
          <Reveal delay={0.3}>
            <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#B8763F" }}>
              {item.kind} · {item.year}
            </span>
            <h2 className="font-display mt-3 text-5xl font-medium tracking-tight text-white sm:text-7xl">{item.name}</h2>
          </Reveal>
        </div>
      </motion.div>

      <div className="mx-auto max-w-4xl px-6 py-16 sm:px-10">
        <Reveal>
          <p className="max-w-2xl text-2xl font-normal leading-snug" style={{ color: INK }}>
            {item.tag}
          </p>
        </Reveal>

        {item.specs && (
          <Reveal delay={0.1} className="mt-14 grid grid-cols-2 gap-8 border-t pt-10 sm:grid-cols-4" style={{ borderColor: LINE }}>
            {item.specs.map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-semibold" style={{ color: INK }}>
                  {s.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wide" style={{ color: MUTE }}>
                  {s.label}
                </div>
              </div>
            ))}
          </Reveal>
        )}

        <Reveal delay={0.2} className="mt-14">
          <a
            href={`https://${item.domain}`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-fit items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-black/20 transition-all duration-300 hover:shadow-lg hover:shadow-black/30"
            style={{ background: INK }}
          >
            View Live Site
            <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Reveal>

        {WORKS.length > 1 && (
          <button
            onClick={() => onNavigate(nextItem)}
            className="group mt-20 flex w-full items-center justify-between border-t py-8 text-left"
            style={{ borderColor: LINE }}
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: MUTE }}>
                Next Project
              </span>
              <div className="font-display mt-2 text-3xl font-medium tracking-tight sm:text-4xl" style={{ color: INK }}>
                {nextItem.name}
              </div>
            </div>
            <ArrowUpRight size={28} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" style={{ color: INK }} />
          </button>
        )}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 2.5 — Process: how the hour actually breaks down             */
/* ------------------------------------------------------------------ */

function ProcessSection() {
  return (
    <section className="w-full px-6 py-20 sm:px-10">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: ACCENTS[1] }}>
          How It Works
        </span>
        <h2 className="font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl" style={{ color: INK }}>
          Inside the Hour
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-stretch">
        <div>
          {PROCESS.map((step, i) => (
            <Reveal
              key={step.index}
              delay={i * 0.08}
              className="grid grid-cols-1 gap-3 border-t py-10 sm:grid-cols-[auto_1fr] sm:gap-10"
              style={{ borderColor: LINE }}
            >
              <span className="text-sm font-semibold" style={{ color: ACCENTS[i % ACCENTS.length] }}>
                {step.index}
              </span>
              <div>
                <h3 className="text-2xl font-medium" style={{ color: INK }}>
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed" style={{ color: MUTE }}>
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15} className="relative min-h-[20rem] w-full overflow-hidden rounded-md shadow-xl shadow-black/10 lg:min-h-0">
          <RevealImage src="/portfolio/catalog-desart.png" className="h-full w-full object-cover object-top" />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 3.2 — Gallery: brand explorations, image-forward grid       */
/* ------------------------------------------------------------------ */

const GALLERY_ITEMS = [
  { src: "/portfolio/catalog-ctr.png", name: "CTR Developments", kind: "Motorsport", accent: ACCENTS[0], tall: true },
  { src: "/portfolio/catalog-lagom.png", name: "Lagom", kind: "Architecture", accent: ACCENTS[1] },
  { src: "/portfolio/catalog-shader.png", name: "Shader", kind: "Creative Studio", accent: ACCENTS[2] },
  { src: "/portfolio/catalog-secl.png", name: "SECL Group", kind: "Software", accent: ACCENTS[3], tall: true },
  { src: "/portfolio/catalog-cocoon.png", name: "Cocoon", kind: "Digital Agency", accent: ACCENTS[4] },
  { src: "/portfolio/catalog-king.png", name: "King Residences", kind: "Real Estate", accent: ACCENTS[0] },
  { src: "/portfolio/catalog-fuego.png", name: "Fuego", kind: "Exploration Brand", accent: ACCENTS[1], tall: true },
  { src: "/portfolio/catalog-desart.png", name: "Desart", kind: "Web Design Studio", accent: ACCENTS[2] },
  { src: "/portfolio/catalog-roco.png", name: "Roco", kind: "E-Commerce", accent: ACCENTS[3] },
  { src: "/portfolio/catalog-vault.png", name: "Vault", kind: "Business Growth", accent: ACCENTS[4] },
  { src: "/portfolio/catalog-airi.png", name: "Airi", kind: "Fashion Retail", accent: ACCENTS[1], tall: true },
  { src: "/portfolio/catalog-ilearts.png", name: "Ilearts", kind: "Home & Decor", accent: ACCENTS[3] },
  { src: "/portfolio/catalog-lezada.png", name: "Lezada", kind: "Sports E-Commerce", accent: ACCENTS[0] },
];

function GalleryTile({ item, delay, tall }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 10);
    rx.set(py * -10);
  };
  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <Reveal delay={delay} className={`group relative overflow-hidden ${tall ? "sm:row-span-2" : ""}`}>
      <motion.div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        data-cursor-text="View"
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 800 }}
        className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-auto sm:h-full"
      >
        <div className="absolute inset-x-0 top-0 z-10 h-1.5" style={{ background: item.accent }} />
        <img
          src={item.src}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 opacity-60 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100"
          style={{ background: "linear-gradient(180deg, rgba(5,5,5,0) 40%, rgba(5,5,5,0.85) 100%)" }}
        />
        <div className="absolute inset-x-0 bottom-0 flex items-baseline justify-between p-5 opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
          <span className="text-lg font-medium text-white">{item.name}</span>
          <span className="rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white" style={{ background: item.accent }}>
            {item.kind}
          </span>
        </div>
      </motion.div>
    </Reveal>
  );
}

function GallerySection() {
  return (
    <section className="w-full py-20">
      <div className="px-6 sm:px-10">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: ACCENTS[3] }}>
            Brand Explorations
          </span>
          <h2 className="font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl" style={{ color: INK }}>
            Every Pixel, Considered
          </h2>
          <p className="mt-5 max-w-xl text-base" style={{ color: MUTE }}>
            A handful of the studio-grade design directions our system can produce inside a single hour — motorsport, architecture, gaming, software, and agency work.
          </p>
        </Reveal>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-1 sm:grid-cols-4 sm:[grid-auto-rows:16rem]">
        {GALLERY_ITEMS.map((item, i) => (
          <GalleryTile key={item.name} item={item} delay={i * 0.05} tall={item.tall} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 3.5 — Testimonials: quiet, no cards, just quotes             */
/* ------------------------------------------------------------------ */

function TestimonialsSection() {
  return (
    <section
      className="w-full px-6 py-20 sm:px-10"
    >
      <Reveal>
        <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: ACCENTS[4] }}>
          Client Word
        </span>
        <h2 className="font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl" style={{ color: INK }}>
          Straight From the Source
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-14 md:grid-cols-2">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.1} className={`relative ${i % 2 === 1 ? "md:mt-16" : ""}`}>
            <span
              className="font-display pointer-events-none absolute -top-10 left-0 select-none text-[9rem] leading-none"
              style={{ color: INK, opacity: 0.05 }}
            >
              “
            </span>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md shadow-xl shadow-black/10">
              <RevealImage src={t.avatar} alt={t.name} className="h-full w-full object-cover object-top" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(5,5,5,0) 50%, rgba(5,5,5,0.75) 100%)" }} />
              <span
                className="absolute bottom-4 left-4 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white"
                style={{ background: ACCENTS[i % ACCENTS.length] }}
              >
                {t.role}
              </span>
            </div>
            <p className="mt-6 text-2xl font-normal leading-snug" style={{ color: INK }}>
              “{t.quote}”
            </p>
            <div className="mt-6 flex items-center gap-3 border-t pt-4" style={{ borderColor: LINE }}>
              <div className="h-9 w-9 overflow-hidden rounded-full ring-2 ring-offset-2" style={{ "--tw-ring-color": ACCENTS[i % ACCENTS.length], "--tw-ring-offset-color": PAPER }}>
                <img src={t.avatar} alt={t.name} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div>
                <span className="text-sm font-medium" style={{ color: INK }}>
                  {t.name}
                </span>
                <span className="ml-2 text-sm" style={{ color: MUTE }}>
                  {t.role}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function WorksSection({ onOpenWork }) {
  return (
    <section id="works" className="w-full px-6 py-20 sm:px-10">
      <Reveal>
        <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: ACCENTS[2] }}>
          Works
        </span>
        <h2 className="font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl" style={{ color: INK }}>
          Selected Builds
        </h2>
      </Reveal>

      <div className="mt-10 border-b" style={{ borderColor: LINE }}>
        {WORKS.map((item, i) => (
          <WorkRow key={item.id} item={item} delay={i * 0.1} accent={ACCENTS[i % ACCENTS.length]} onOpen={onOpenWork} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 4 — Packages: plain rows, no boxed pricing cards             */
/* ------------------------------------------------------------------ */

function PackageRow({ pkg, delay, onSelect, accent }) {
  return (
    <Reveal
      delay={delay}
      className="relative border-t py-10"
      style={{
        borderColor: pkg.highlighted ? accent : LINE,
        borderTopWidth: pkg.highlighted ? 2 : 1,
        background: pkg.highlighted ? `radial-gradient(900px circle at 0% 50%, ${accent}28, transparent 75%)` : undefined,
      }}
    >
      <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-[auto_1fr_1.4fr_auto_auto] sm:items-center">
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-md shadow-xl shadow-black/10">
          <img src={pkg.thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-2xl font-medium" style={{ color: INK }}>
            {pkg.name}
          </span>
          {pkg.highlighted && (
            <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-white" style={{ background: accent }}>
              Recommended
            </span>
          )}
        </div>
        <div>
          <p className="text-sm" style={{ color: MUTE }}>
            {pkg.tag}
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {pkg.features.map((f) => (
              <li key={f} className="flex items-center gap-1.5 text-xs" style={{ color: MUTE }}>
                <Check size={12} style={{ color: accent }} /> {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="text-2xl font-semibold" style={{ color: pkg.highlighted ? accent : INK }}>
          {typeof pkg.price === "number" ? (
            <>
              $<CountUpStat target={pkg.price} thousands />
            </>
          ) : (
            pkg.price
          )}
        </div>
        <Magnetic className="justify-self-start sm:justify-self-end">
          <button
            onClick={onSelect}
            className="rounded-full border px-6 py-2.5 text-sm font-semibold transition-colors duration-200"
            style={
              pkg.highlighted
                ? { background: accent, borderColor: accent, color: "#fff" }
                : { borderColor: INK, color: INK }
            }
          >
            Select
          </button>
        </Magnetic>
      </div>
    </Reveal>
  );
}

function PackagesSection({ onSelect }) {
  return (
    <section
      id="packages"
      className="w-full px-6 py-20 sm:px-10"
    >
      <Reveal className="flex flex-col items-start justify-between gap-4 border-b pb-8 sm:flex-row sm:items-end" style={{ borderColor: LINE }}>
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: ACCENTS[0] }}>
            Packages
          </span>
          <h2 className="font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl" style={{ color: INK }}>
            What It Costs
          </h2>
        </div>
        <p className="max-w-xs text-sm" style={{ color: MUTE }}>
          No hidden fees, no scope surprises — pick a tier and lock a build slot today.
        </p>
      </Reveal>

      <div className="mt-4">
        {PACKAGES.map((pkg, i) => (
          <PackageRow key={pkg.id} pkg={pkg} delay={i * 0.08} onSelect={() => onSelect(pkg.name)} accent={ACCENTS[i % ACCENTS.length]} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 5 — Contact                                                 */
/* ------------------------------------------------------------------ */

function CTABand() {
  return (
    <section className="relative w-full overflow-hidden px-6 py-28 text-center sm:px-10" style={{ background: "#050505" }}>
      <div
        className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #B8763F, transparent 70%)" }}
      />
      <Reveal className="relative z-10 mx-auto max-w-3xl">
        <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: "#B8763F" }}>
          Got 60 Minutes?
        </span>
        <h2 className="font-display mt-5 text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-6xl">
          Let's build something that ships before the hour is up.
        </h2>
        <Magnetic className="mt-10 inline-block">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-black/20 transition-all duration-300 hover:shadow-lg hover:shadow-black/30"
            style={{ backgroundImage: "linear-gradient(90deg, #B8763F, #A85074)" }}
          >
            Start the Clock
            <ArrowUpRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Magnetic>
      </Reveal>
    </section>
  );
}

function FloatingField({ label, name, value, onChange, type = "text", textarea = false, rows }) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  const Field = textarea ? "textarea" : "input";

  return (
    <div className="relative border-b pb-2 pt-6" style={{ borderColor: LINE }}>
      <motion.span
        className="pointer-events-none absolute left-0 uppercase tracking-wide"
        style={{ color: active ? "#B8763F" : MUTE }}
        animate={{ top: active ? 0 : 22, fontSize: active ? "0.7rem" : "1.125rem" }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {label}
      </motion.span>
      <Field
        required
        type={textarea ? undefined : type}
        rows={textarea ? rows : undefined}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`relative w-full bg-transparent pt-4 pb-1 text-lg outline-none ${textarea ? "resize-none" : ""}`}
        style={{ color: INK }}
      />
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] origin-left"
        style={{ width: "100%", backgroundImage: "linear-gradient(90deg, #B8763F, #A85074)" }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

function ContactSection({ selectedPackage }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="w-full px-6 py-20 sm:px-10"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: ACCENTS[1] }}>
            Contact
          </span>
          <h2 className="font-display mt-4 text-4xl font-medium tracking-tight sm:text-5xl" style={{ color: INK }}>
            Let's Talk.
          </h2>
          {selectedPackage && (
            <p className="mt-4 text-sm" style={{ color: MUTE }}>
              Package selected: <span style={{ color: INK }}>{selectedPackage}</span>
            </p>
          )}
          <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-md shadow-xl shadow-black/10">
            <RevealImage src="/portfolio/catalog-fuego.png" className="h-full w-full object-cover object-top" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {!sent ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <FloatingField label="Name" name="name" value={form.name} onChange={handleChange} />
              <FloatingField label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
              <FloatingField label="What are you building?" name="message" textarea rows={2} value={form.message} onChange={handleChange} />
              <Magnetic className="mt-2 w-fit">
                <button
                  type="submit"
                  className="inline-flex w-fit items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-black/20 transition-all duration-300 hover:shadow-lg hover:shadow-black/30"
                  style={{ backgroundImage: "linear-gradient(90deg, #3D5A80, #5B4B8A)" }}
                >
                  Send Message <ArrowUpRight size={16} />
                </button>
              </Magnetic>
            </form>
          ) : (
            <div>
              <span className="text-xs uppercase tracking-wide" style={{ color: MUTE }}>
                Sent
              </span>
              <p className="mt-3 max-w-sm text-2xl font-normal" style={{ color: INK }}>
                Thanks, {form.name.split(" ")[0] || "friend"} — a strategist replies within the hour.
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  FOOTER                                                             */
/* ------------------------------------------------------------------ */

const FOOTER_COLUMNS = [
  {
    title: "Navigate",
    links: NAV_LINKS.slice(1),
  },
  {
    title: "Work",
    links: [
      { label: "Obsidian Residences", id: "obsidian-residences", isWork: true },
      { label: "NOIR", id: "noir", isWork: true },
    ],
  },
];

function Footer({ onOpenWork }) {
  const handleNav = (e, id, isWork) => {
    e.preventDefault();
    if (isWork) {
      const item = WORKS.find((w) => w.id === id);
      if (item) onOpenWork(item);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const footerMute = "rgba(255,255,255,0.45)";
  const footerLine = "rgba(255,255,255,0.1)";
  const orange = "#B8763F";

  return (
    <footer className="relative w-full overflow-hidden px-6 pt-20 sm:px-10" style={{ background: "#050505" }}>
      <div
        className="absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #A85074, transparent 70%)" }}
      />
      <div
        className="absolute -left-24 bottom-0 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #3E7C5A, transparent 70%)" }}
      />
      <div className="relative z-10 grid grid-cols-1 gap-10 pb-14 sm:grid-cols-4">
        <div>
          <span className="text-lg font-semibold text-white">Website in 60 Minutes</span>
          <p className="mt-3 max-w-xs text-sm" style={{ color: footerMute }}>
            Real estate and e-commerce websites, hand-coded and shipped inside a single hour.
          </p>
          <a
            href="mailto:build@websitein60minutes.com"
            className="mt-4 inline-block text-sm text-white underline underline-offset-4"
            style={{ textDecorationColor: footerLine }}
          >
            build@websitein60minutes.com
          </a>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <span className="text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: footerMute }}>
              {col.title}
            </span>
            <ul className="mt-4 flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link.label || link.id}>
                  <a
                    href={link.isWork ? "#works" : `#${link.id}`}
                    onClick={(e) => handleNav(e, link.id, link.isWork)}
                    className="text-sm text-white transition-opacity duration-200 hover:opacity-100"
                    style={{ opacity: 0.6 }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex justify-start sm:justify-end">
          <Magnetic>
            <button
              onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}
              className="flex h-14 w-14 items-center justify-center rounded-full border transition-colors duration-300 hover:border-white/40"
              style={{ borderColor: footerLine }}
              aria-label="Back to top"
            >
              <ArrowUpRight size={18} className="-rotate-45 text-white" />
            </button>
          </Magnetic>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-between gap-3 border-t py-6 sm:flex-row" style={{ borderColor: footerLine }}>
        <span className="text-xs font-medium" style={{ color: orange }}>
          © {new Date().getFullYear()} Website in 60 Minutes — All builds final.
        </span>
        <span className="text-xs" style={{ color: footerMute }}>
          Built in 60 minutes, naturally.
        </span>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  ROOT COMPONENT                                                     */
/* ------------------------------------------------------------------ */

export default function WebsiteIn60MinutesUltimate() {
  const [selectedPkg, setSelectedPkg] = useState(null);
  const [activeWork, setActiveWork] = useState(null);

  return (
    <MotionConfig reducedMotion="user">
    <div
      className="w-full font-sans antialiased"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(184,118,63,0.13) 0%, rgba(61,90,128,0.13) 16%, rgba(91,75,138,0.13) 32%, rgba(62,124,90,0.13) 48%, rgba(168,80,116,0.13) 64%, rgba(184,118,63,0.13) 80%, rgba(61,90,128,0.13) 100%)",
        backgroundColor: PAPER,
        color: INK,
      }}
    >
      <div className="grain-overlay" />
      <IntroLoader />
      <CustomCursor />
      <SideDots />
      <ActivityToast />
      <Navbar />
      <HeroStage />
      <ScrollWordCycle />
      <AboutSection />
      <ProcessSection />
      <WorksSection onOpenWork={setActiveWork} />
      <GallerySection />
      <TestimonialsSection />
      <PackagesSection
        onSelect={(name) => {
          setSelectedPkg(name);
          document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        }}
      />
      <CTABand />
      <ContactSection selectedPackage={selectedPkg} />
      <Footer onOpenWork={setActiveWork} />

      <AnimatePresence>
        {activeWork && <WorkCaseStudy item={activeWork} onClose={() => setActiveWork(null)} onNavigate={setActiveWork} />}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}

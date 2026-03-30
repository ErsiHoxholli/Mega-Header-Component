"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease },
  }),
};

function useParallax(offset = 80) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  return { ref, y };
}

/* Carousel slides data */

const carouselSlides = [
  {
    step: "01",
    label: "Install",
    title: "Drop in with one command",
    description:
      "Copy the component folder into your project or install it as a package. Zero external CSS files needed — everything is Tailwind utility classes.",
    fileName: "terminal",
    code: [
      { text: "$ ", cls: "text-zinc-500" },
      { text: "npx create-mega-header@latest", cls: "text-zinc-300" },
      { text: "\n\n", cls: "" },
      { text: "  \u2713 ", cls: "text-emerald-400" },
      { text: "Component copied to ", cls: "text-zinc-500" },
      { text: "./components/mega-header/", cls: "text-zinc-300" },
      { text: "\n", cls: "" },
      { text: "  \u2713 ", cls: "text-emerald-400" },
      { text: "Types exported", cls: "text-zinc-500" },
      { text: "\n", cls: "" },
      { text: "  \u2713 ", cls: "text-emerald-400" },
      { text: "Sample data included", cls: "text-zinc-500" },
      { text: "\n", cls: "" },
      { text: "  \u2713 ", cls: "text-emerald-400" },
      { text: "Ready to use!", cls: "text-zinc-500" },
    ],
  },
  {
    step: "02",
    label: "Configure",
    title: "Define your navigation data",
    description:
      "Pass a simple array of NavItem objects. Each item can nest up to 3 levels deep — categories, subcategories, and sub-items. All fully typed with TypeScript.",
    fileName: "nav-data.ts",
    code: [
      { text: "export const ", cls: "text-[#c678dd]" },
      { text: "navItems", cls: "text-[#e5c07b]" },
      { text: ": ", cls: "text-zinc-400" },
      { text: "NavItem", cls: "text-[#e5c07b]" },
      { text: "[] = [\n", cls: "text-zinc-400" },
      { text: "  {\n", cls: "text-zinc-400" },
      { text: "    id: ", cls: "text-zinc-400" },
      { text: '"products"', cls: "text-[#98c379]" },
      { text: ",\n", cls: "text-zinc-400" },
      { text: "    label: ", cls: "text-zinc-400" },
      { text: '"Products"', cls: "text-[#98c379]" },
      { text: ",\n", cls: "text-zinc-400" },
      { text: "    href: ", cls: "text-zinc-400" },
      { text: '"/products"', cls: "text-[#98c379]" },
      { text: ",\n", cls: "text-zinc-400" },
      { text: "    children: ", cls: "text-zinc-400" },
      { text: "[", cls: "text-zinc-400" },
      { text: " /* subcategories */ ", cls: "text-zinc-600" },
      { text: "]\n", cls: "text-zinc-400" },
      { text: "  },\n", cls: "text-zinc-400" },
      { text: "  ", cls: "" },
      { text: "// ...more items", cls: "text-zinc-600" },
      { text: "\n]", cls: "text-zinc-400" },
    ],
  },
  {
    step: "03",
    label: "Integrate",
    title: "Add to your layout",
    description:
      "Import MegaHeader and render it in your root layout. It's a fixed-position component — no wrapper needed. Pass items, brand, and settings as props.",
    fileName: "layout.tsx",
    code: [
      { text: "import ", cls: "text-[#c678dd]" },
      { text: "{ ", cls: "text-zinc-300" },
      { text: "MegaHeader", cls: "text-[#e5c07b]" },
      { text: " } ", cls: "text-zinc-300" },
      { text: "from ", cls: "text-[#c678dd]" },
      { text: '"@/mega-header"\n', cls: "text-[#98c379]" },
      { text: "import ", cls: "text-[#c678dd]" },
      { text: "{ ", cls: "text-zinc-300" },
      { text: "navItems, brand, settings", cls: "text-[#e5c07b]" },
      { text: " } ", cls: "text-zinc-300" },
      { text: "from ", cls: "text-[#c678dd]" },
      { text: '"@/config/nav"\n\n', cls: "text-[#98c379]" },
      { text: "export default ", cls: "text-[#c678dd]" },
      { text: "function ", cls: "text-[#61afef]" },
      { text: "Layout", cls: "text-[#e5c07b]" },
      { text: "({ children }) {\n", cls: "text-zinc-400" },
      { text: "  return (\n    <>\n", cls: "text-zinc-400" },
      { text: "      <", cls: "text-zinc-400" },
      { text: "MegaHeader\n", cls: "text-[#e5c07b]" },
      { text: "        items", cls: "text-[#d19a66]" },
      { text: "={navItems}\n", cls: "text-zinc-400" },
      { text: "        brand", cls: "text-[#d19a66]" },
      { text: "={brand}\n", cls: "text-zinc-400" },
      { text: "        navSettings", cls: "text-[#d19a66]" },
      { text: "={settings}\n", cls: "text-zinc-400" },
      { text: "      />\n", cls: "text-zinc-400" },
      { text: "      {children}\n", cls: "text-zinc-300" },
      { text: "    </>\n  )\n}", cls: "text-zinc-400" },
    ],
  },
  {
    step: "04",
    label: "Customize",
    title: "Make it yours",
    description:
      "Configure the brand logo, CTA buttons, gradient colors, header height, and close delay. Everything is controlled through props and Tailwind classes — no CSS overrides needed.",
    fileName: "config.ts",
    code: [
      { text: "export const ", cls: "text-[#c678dd]" },
      { text: "brand", cls: "text-[#e5c07b]" },
      { text: ": ", cls: "text-zinc-400" },
      { text: "SiteBrand", cls: "text-[#e5c07b]" },
      { text: " = {\n", cls: "text-zinc-400" },
      { text: "  name: ", cls: "text-zinc-400" },
      { text: '"YourBrand"', cls: "text-[#98c379]" },
      { text: ",\n", cls: "text-zinc-400" },
      { text: "  logo: ", cls: "text-zinc-400" },
      { text: "{\n", cls: "text-zinc-400" },
      { text: "    url: ", cls: "text-zinc-400" },
      { text: '"/logo.svg"', cls: "text-[#98c379]" },
      { text: ",\n", cls: "text-zinc-400" },
      { text: "    alt: ", cls: "text-zinc-400" },
      { text: '"Logo"', cls: "text-[#98c379]" },
      { text: ",\n", cls: "text-zinc-400" },
      { text: "    width: ", cls: "text-zinc-400" },
      { text: "36", cls: "text-[#d19a66]" },
      { text: ", height: ", cls: "text-zinc-400" },
      { text: "36", cls: "text-[#d19a66]" },
      { text: "\n  }\n}\n\n", cls: "text-zinc-400" },
      { text: "export const ", cls: "text-[#c678dd]" },
      { text: "settings", cls: "text-[#e5c07b]" },
      { text: ": ", cls: "text-zinc-400" },
      { text: "NavbarSettings", cls: "text-[#e5c07b]" },
      { text: " = {\n", cls: "text-zinc-400" },
      { text: "  downloadLabel: ", cls: "text-zinc-400" },
      { text: '"Get Started"', cls: "text-[#98c379]" },
      { text: ",\n", cls: "text-zinc-400" },
      { text: "  downloadUrl: ", cls: "text-zinc-400" },
      { text: '"/signup"', cls: "text-[#98c379]" },
      { text: "\n}", cls: "text-zinc-400" },
    ],
  },
  {
    step: "05",
    label: "Ship",
    title: "Deploy with confidence",
    description:
      "The component is fully typed, tree-shakeable, SSR-compatible, and built on HeroUI + Framer Motion. Works with Next.js App Router out of the box. No hydration mismatches.",
    fileName: "terminal",
    code: [
      { text: "$ ", cls: "text-zinc-500" },
      { text: "next build", cls: "text-zinc-300" },
      { text: "\n\n", cls: "" },
      { text: "  \u25b2 Next.js 16.2.1\n\n", cls: "text-zinc-500" },
      { text: "  \u2713 ", cls: "text-emerald-400" },
      { text: "Compiled successfully\n", cls: "text-zinc-400" },
      { text: "  \u2713 ", cls: "text-emerald-400" },
      { text: "TypeScript — no errors\n", cls: "text-zinc-400" },
      { text: "  \u2713 ", cls: "text-emerald-400" },
      { text: "Static pages generated\n\n", cls: "text-zinc-400" },
      { text: "  Route       Size\n", cls: "text-zinc-600" },
      { text: "  /           ", cls: "text-zinc-300" },
      { text: "4.2 kB\n", cls: "text-emerald-400" },
      { text: "\n  \u2713 ", cls: "text-emerald-400" },
      { text: "Ready to deploy", cls: "text-zinc-300" },
    ],
  },
];

function HowItWorksCarousel() {
  const [active, setActive] = useState(0);
  const total = carouselSlides.length;

  const goTo = (i: number) => setActive(i);
  const prev = () => setActive((a) => (a - 1 + total) % total);
  const next = () => setActive((a) => (a + 1) % total);

  const slide = carouselSlides[active];

  return (
    <section className="relative py-36 px-6 bg-zinc-950 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(139,47,192,0.15),transparent)]" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p
            className="text-sm font-semibold tracking-widest uppercase text-[#8b2fc0] mb-5"
            variants={fadeUp}
            custom={0}
          >
            How it works
          </motion.p>
          <motion.h2
            className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.05]"
            variants={fadeUp}
            custom={1}
          >
            From install to deploy
          </motion.h2>
        </motion.div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {carouselSlides.map((s, i) => (
            <button
              key={s.step}
              type="button"
              onClick={() => goTo(i)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                i === active
                  ? "bg-white/10 text-white border border-white/20"
                  : "text-zinc-500 hover:text-zinc-300 border border-transparent"
              }`}
            >
              <span className={`text-xs font-bold ${i === active ? "text-[#8b2fc0]" : "text-zinc-600"}`}>
                {s.step}
              </span>
              <span className="hidden sm:inline">{s.label}</span>
            </button>
          ))}
        </div>

        {/* Carousel content */}
        <div className="grid lg:grid-cols-2 gap-10 items-start min-h-[420px]">
          {/* Left — description */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`desc-${active}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.35, ease }}
              className="flex flex-col justify-center py-4"
            >
              <div className="inline-flex items-center gap-2 mb-6">
                <span className="text-xs font-bold text-[#8b2fc0] bg-[#8b2fc0]/10 px-3 py-1 rounded-full">
                  Step {slide.step}
                </span>
                <span className="text-xs text-zinc-500">{active + 1} of {total}</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-5 tracking-tight leading-tight">
                {slide.title}
              </h3>
              <p className="text-[16px] text-zinc-400 leading-[1.8] mb-10">
                {slide.description}
              </p>

              {/* Navigation arrows */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prev}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/25 hover:bg-white/5 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path d="M15.75 19.5L8.25 12l7.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={next}
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/25 hover:bg-white/5 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path d="M8.25 4.5l7.5 7.5-7.5 7.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {/* Progress bar */}
                <div className="flex-1 h-1 bg-white/5 rounded-full ml-4 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#d42a3c] via-[#8b2fc0] to-[#2544d4] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${((active + 1) / total) * 100}%` }}
                    transition={{ duration: 0.4, ease }}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right — code window */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`code-${active}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease }}
              className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40"
            >
              {/* Title bar */}
              <div className="flex items-center gap-2 px-5 py-3.5 bg-zinc-900 border-b border-white/5">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>
                <span className="ml-3 text-xs text-zinc-500 font-mono">{slide.fileName}</span>
              </div>
              {/* Code content */}
              <div className="p-7 bg-zinc-950 font-mono text-[13px] leading-[2] overflow-x-auto min-h-[320px]">
                {slide.code.map((token, j) => (
                  <span key={j} className={token.cls}>
                    {token.text.split("\n").map((line, k, arr) => (
                      <span key={k}>
                        {line}
                        {k < arr.length - 1 && <br />}
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(heroProgress, [0, 1], [1, 0.95]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);

  const p1 = useParallax(40);
  const p2 = useParallax(50);
  const p3 = useParallax(35);
  const p4 = useParallax(45);

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden"
      >
        {/* Clean white background matching the header */}

        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-24"
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white/70 border border-zinc-200/60 shadow-sm backdrop-blur-md mb-10"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.05, ease }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8b2fc0]/40" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gradient-to-r from-[#d42a3c] to-[#8b2fc0]" />
            </span>
            <span className="text-xs font-semibold text-zinc-600 tracking-wide">Open Source &middot; MIT Licensed</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-[clamp(3.5rem,10vw,9rem)] font-extrabold tracking-[-0.04em] leading-[0.85] mb-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#d42a3c] via-[#8b2fc0] to-[#2544d4] [-webkit-background-clip:text]">
              Mega
            </span>
            <span className="text-zinc-900">Header</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-[clamp(1.1rem,2.5vw,1.5rem)] text-zinc-400 max-w-2xl mx-auto mb-14 leading-relaxed font-normal"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
          >
            Glassmorphic navigation with 3-level mega-menus, silky CSS grid
            animations, and pixel-perfect responsive design.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
          >
            <a
              href="#showcase"
              className="group relative inline-flex items-center gap-2.5 px-9 py-4 rounded-full text-white font-semibold text-[15px] overflow-hidden [background:linear-gradient(135deg,#d42a3c_25%,#8b2fc0_60%,#2544d4)] shadow-xl shadow-purple-500/15 hover:shadow-2xl hover:shadow-purple-500/25 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
            >
              <span className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
              <span className="relative">See it in action</span>
              <svg className="relative w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="https://github.com/ErsiHoxholli/Mega-Header-Component"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-9 py-4 rounded-full text-zinc-600 font-semibold text-[15px] border border-zinc-200/80 bg-white/50 backdrop-blur-sm hover:bg-white hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
            >
              <svg className="w-5 h-5 text-zinc-500 group-hover:text-zinc-700 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              View on GitHub
            </a>
          </motion.div>

          {/* Code hint */}
          <motion.div
            className="mt-16 inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-zinc-900 text-zinc-300 text-sm font-mono shadow-2xl shadow-zinc-900/20"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease }}
          >
            <span className="text-zinc-500">$</span>
            <span>npx create-mega-header</span>
            <span className="text-zinc-600">|</span>
            <span className="text-emerald-400 text-xs font-semibold tracking-wider uppercase">ready</span>
          </motion.div>
        </motion.div>

        {/* Scroll mouse */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className="w-5 h-8 rounded-full border-2 border-zinc-300 flex items-start justify-center p-1"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-1.5 rounded-full bg-zinc-400"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Bento Features ────────────────────────────────────── */}
      <section id="features" className="relative py-36 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="max-w-2xl mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p
              className="text-sm font-semibold tracking-widest uppercase text-[#8b2fc0] mb-5"
              variants={fadeUp}
              custom={0}
            >
              Capabilities
            </motion.p>
            <motion.h2
              className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-900 leading-[1.05]"
              variants={fadeUp}
              custom={1}
            >
              Everything you need,<br />nothing you don&apos;t
            </motion.h2>
          </motion.div>

          {/* Grid layout — 3 equal columns, 2 rows */}
          <div className="grid md:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className={`group relative overflow-hidden rounded-[1.75rem] border border-zinc-200/70 ${feature.bg} p-9 flex flex-col justify-between hover:shadow-2xl hover:shadow-zinc-200/60 hover:border-zinc-300/80 transition-all duration-500`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={fadeUp}
                custom={i}
              >
                <div>
                  <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/80 border border-zinc-200/50 shadow-sm backdrop-blur-sm group-hover:scale-110 group-hover:shadow-md transition-all duration-300">
                    <span className="text-2xl">{feature.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-3 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-[15px] text-zinc-500 leading-[1.7] max-w-md">
                    {feature.description}
                  </p>
                </div>
                <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-gradient-to-br from-[#8b2fc0]/[0.04] to-[#2544d4]/[0.04] translate-x-12 translate-y-12 group-hover:scale-[2] transition-transform duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works — Carousel ─────────────────────────── */}
      <HowItWorksCarousel />

      {/* ── Showcase Cards ────────────────────────────────────── */}
      <section id="showcase" className="relative py-36 px-6 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p
              className="text-sm font-semibold tracking-widest uppercase text-[#d42a3c] mb-5"
              variants={fadeUp}
              custom={0}
            >
              Glass Demo
            </motion.p>
            <motion.h2
              className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-900 mb-6"
              variants={fadeUp}
              custom={1}
            >
              Adapts to any palette
            </motion.h2>
            <motion.p
              className="text-lg text-zinc-400 max-w-xl mx-auto"
              variants={fadeUp}
              custom={2}
            >
              Scroll these colors behind the header and open the mega-menu to
              watch the glass blur respond in real time.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { ...showcaseCards[0], parallax: p1 },
              { ...showcaseCards[1], parallax: p2 },
              { ...showcaseCards[2], parallax: p3 },
              { ...showcaseCards[3], parallax: p4 },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                ref={card.parallax.ref}
                style={{ y: card.parallax.y }}
                className="group rounded-[1.75rem] overflow-hidden border border-zinc-200/70 bg-white hover:shadow-2xl hover:shadow-zinc-200/50 hover:-translate-y-1 transition-all duration-500"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={fadeUp}
                custom={i}
              >
                <div className={`h-64 ${card.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(255,255,255,0.25),transparent_60%)]" />
                  <div className="absolute bottom-5 left-6 right-6 backdrop-blur-xl bg-white/15 rounded-2xl px-5 py-4 border border-white/20 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    <p className="text-white/90 text-sm font-medium">{card.hint}</p>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-lg font-bold text-zinc-900 mb-1.5">{card.title}</h3>
                  <p className="text-[15px] text-zinc-400 leading-relaxed">{card.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Full Gradient Band ────────────────────────────────── */}
      <section className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#d42a3c] via-[#8b2fc0] to-[#2544d4]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.18),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(255,255,255,0.12),transparent_45%)]" />

        <motion.div
          className="relative z-10 text-center px-6 max-w-3xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            className="text-4xl sm:text-7xl font-bold text-white tracking-tight mb-6"
            variants={fadeUp}
            custom={0}
          >
            Full spectrum glass
          </motion.h2>
          <motion.p
            className="text-lg sm:text-xl text-white/70 leading-relaxed"
            variants={fadeUp}
            custom={1}
          >
            Open Products or Solutions above right now.
            The header glass blurs and blends these colors in real time.
          </motion.p>
        </motion.div>
      </section>

      {/* ── Tech Stack ────────────────────────────────────────── */}
      <section id="stack" className="relative py-36 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p
              className="text-sm font-semibold tracking-widest uppercase text-[#2544d4] mb-5"
              variants={fadeUp}
              custom={0}
            >
              Technology
            </motion.p>
            <motion.h2
              className="text-4xl sm:text-6xl font-bold tracking-tight text-zinc-900 mb-6"
              variants={fadeUp}
              custom={1}
            >
              Modern stack
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {techStack.map((tech, i) => (
              <motion.div
                key={tech.name}
                className="group flex flex-col items-center gap-5 p-10 rounded-[1.75rem] border border-zinc-200/70 bg-zinc-50/50 hover:bg-white hover:shadow-2xl hover:shadow-zinc-200/60 hover:border-zinc-300/80 hover:-translate-y-1 transition-all duration-500"
                variants={fadeUp}
                custom={i}
              >
                <div className="text-5xl group-hover:scale-110 transition-transform duration-300">{tech.icon}</div>
                <div className="text-center">
                  <p className="text-base font-bold text-zinc-900 tracking-tight">{tech.name}</p>
                  <p className="text-sm text-zinc-400 mt-1">{tech.version}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="relative py-36 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#faf5ff] to-[#f0e6ff]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-to-r from-[#8b2fc0]/4 to-[#2544d4]/4 blur-[100px]" />

        <motion.div
          className="relative z-10 max-w-3xl mx-auto text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            className="text-4xl sm:text-7xl font-bold tracking-tight text-zinc-900 mb-6 leading-[0.95]"
            variants={fadeUp}
            custom={0}
          >
            Ship it today
          </motion.h2>
          <motion.p
            className="text-lg text-zinc-400 mb-14 leading-relaxed max-w-lg mx-auto"
            variants={fadeUp}
            custom={1}
          >
            Drop the component in, pass your data, deploy.
            Zero CSS files, fully typed, production ready.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={fadeUp}
            custom={2}
          >
            <a
              href="https://github.com/ErsiHoxholli/Mega-Header-Component"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2.5 px-9 py-4 rounded-full text-white font-semibold text-[15px] overflow-hidden [background:linear-gradient(135deg,#d42a3c_25%,#8b2fc0_60%,#2544d4)] shadow-xl shadow-purple-500/15 hover:shadow-2xl hover:shadow-purple-500/25 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
            >
              <span className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
              <svg className="relative w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              <span className="relative">Get the code</span>
              <svg className="relative w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer className="border-t border-zinc-200/80 py-14 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-lg font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#d42a3c] via-[#8b2fc0] to-[#2544d4]">
              MegaHeader
            </span>
            <span className="text-zinc-300">|</span>
            <span className="text-sm text-zinc-400">Open Source Navigation Component</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#features" className="text-sm text-zinc-400 hover:text-zinc-600 transition-colors">Features</a>
            <a href="#showcase" className="text-sm text-zinc-400 hover:text-zinc-600 transition-colors">Showcase</a>
            <a href="#stack" className="text-sm text-zinc-400 hover:text-zinc-600 transition-colors">Stack</a>
            <a href="https://github.com/ErsiHoxholli/Mega-Header-Component" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-zinc-600 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

/* Static data */

const features = [
  {
    icon: "\u2728",
    title: "Glassmorphic Surface",
    description:
      "A single unified blur layer for header and mega-menu. No seams, no dropdowns \u2014 one continuous glass surface.",

    bg: "bg-gradient-to-br from-white to-zinc-50/80",
  },
  {
    icon: "\u26a1",
    title: "Zero-Flicker Expansion",
    description:
      "CSS grid-template-rows animation eliminates layout shifts found in height-based transitions.",

    bg: "bg-gradient-to-br from-white to-[#faf5ff]",
  },
  {
    icon: "\ud83c\udfaf",
    title: "3-Level Hierarchy",
    description:
      "Categories, subcategories, and items. Columns auto-adapt to content from a single data structure.",

    bg: "bg-gradient-to-br from-white to-[#f0f4ff]",
  },
  {
    icon: "\ud83d\udcf1",
    title: "Fully Responsive",
    description:
      "Desktop mega-menu with hover intent. Mobile accordion with recursive nesting and smooth animations.",

    bg: "bg-gradient-to-br from-white to-[#fff5f5]",
  },
  {
    icon: "\u2328\ufe0f",
    title: "Keyboard Accessible",
    description:
      "Escape to close, tab to navigate. Every link is focusable and reachable without a mouse.",

    bg: "bg-gradient-to-br from-white to-[#f5fff5]",
  },
  {
    icon: "\ud83c\udfa8",
    title: "Entrance Animations",
    description:
      "Letter-by-letter gradient brand sweep, staggered pill entrances, and silky smooth transitions.",

    bg: "bg-gradient-to-br from-white to-zinc-50/80",
  },
];

const showcaseCards = [
  {
    title: "Deep Purple",
    description: "Rich saturated tones demonstrate the header blur at its most vivid.",
    gradient: "bg-gradient-to-br from-[#4a00e0] to-[#8e2de2]",
    hint: "Open the mega-menu to see glass blur over this gradient",
  },
  {
    title: "Warm Sunset",
    description: "The backdrop-saturate filter amplifies warm reds and oranges beautifully.",
    gradient: "bg-gradient-to-br from-[#d42a3c] to-[#f5af19]",
    hint: "Scroll so this card sits behind the header",
  },
  {
    title: "Ocean Blue",
    description: "Cool blues blend seamlessly, creating a cohesive depth effect.",
    gradient: "bg-gradient-to-br from-[#0052d4] to-[#65c7f7]",
    hint: "The glass effect preserves color temperature",
  },
  {
    title: "Emerald Green",
    description: "A contrasting palette proves the header works on any background.",
    gradient: "bg-gradient-to-br from-[#11998e] to-[#38ef7d]",
    hint: "Even complementary colors work under the glass",
  },
];

const techStack = [
  { icon: "\u25b2", name: "Next.js", version: "v16" },
  { icon: "\ud83d\udc8e", name: "HeroUI", version: "v3" },
  { icon: "\ud83c\udfac", name: "Framer Motion", version: "v12" },
  { icon: "\ud83c\udfa8", name: "Tailwind CSS", version: "v4" },
];

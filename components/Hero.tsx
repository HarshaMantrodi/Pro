"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  Megaphone,
  Clapperboard,
  Bot,
  Cloud,
  Search,
  Smartphone,
  Play,
} from "lucide-react";
import { SITE } from "@/lib/data";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

type FloatingCardData = {
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  className: string;
  depth: number;
  delay: number;
};

function FloatingCard({
  card,
  sx,
  sy,
}: {
  card: FloatingCardData;
  sx: MotionValue<number>;
  sy: MotionValue<number>;
}) {
  const { label, icon: Icon, className, depth, delay } = card;
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth * 0.7);

  return (
    <motion.div style={{ x, y }} className={`absolute ${className} hidden sm:block`}>
      <div
        className="glass animate-float flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-float"
        style={{ animationDelay: `${delay}s` }}
      >
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent text-[#fff] shadow-glow">
          <Icon size={17} />
        </span>
        <span className="whitespace-nowrap text-sm font-semibold text-navy">{label}</span>
      </div>
    </motion.div>
  );
}

const FLOATING_CARDS: FloatingCardData[] = [
  { label: "Digital Marketing", icon: Megaphone, className: "left-[-8%] top-[6%]", depth: 30, delay: 0 },
  { label: "Media Production", icon: Clapperboard, className: "right-[-6%] top-[16%]", depth: 46, delay: 0.6 },
  { label: "AI Automation", icon: Bot, className: "left-[-12%] top-[46%]", depth: 60, delay: 1.2 },
  { label: "Cloud Solutions", icon: Cloud, className: "right-[-10%] top-[54%]", depth: 36, delay: 1.8 },
  { label: "SEO Growth", icon: Search, className: "left-[4%] bottom-[-4%]", depth: 50, delay: 2.4 },
  { label: "App Development", icon: Smartphone, className: "right-[2%] bottom-[-8%]", depth: 42, delay: 3 },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const laptopX = useTransform(sx, (v) => v * 18);
  const laptopY = useTransform(sy, (v) => v * 12);
  const laptopRotX = useTransform(sy, (v) => v * -5);
  const laptopRotY = useTransform(sx, (v) => v * 7);

  const onMouseMove = (e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      className="relative flex min-h-screen items-center overflow-hidden pt-[76px]"
    >
      {/* ---- Background layers ---- */}
      <div className="absolute inset-0 bg-grid opacity-70" aria-hidden />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(59,130,246,0.1),transparent_50%)]"
        aria-hidden
      />
      <div className="absolute -left-32 top-24 h-96 w-96 animate-blob rounded-full bg-primary/20 blur-[110px]" aria-hidden />
      <div className="absolute -right-24 bottom-10 h-[28rem] w-[28rem] animate-blob rounded-full bg-accent/20 blur-[120px] [animation-delay:-6s]" aria-hidden />
      {/* Particles */}
      <div aria-hidden className="absolute inset-0">
        {[...Array(14)].map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 animate-float rounded-full bg-primary/40"
            style={{
              left: `${(i * 137) % 100}%`,
              top: `${(i * 61) % 100}%`,
              animationDelay: `${(i % 7) * 0.9}s`,
              animationDuration: `${5 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      <div className="container-x relative z-10 grid items-center gap-16 py-20 lg:grid-cols-2 lg:gap-10">
        {/* ---- Left: copy ---- */}
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.span variants={item} className="eyebrow">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Welcome to Provard
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-5xl font-bold leading-[1.05] text-navy sm:text-6xl xl:text-7xl"
          >
            We Build
            <br />
            Businesses.
            <br />
            <span className="text-gradient">We Drive Growth.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
            {SITE.description}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="#services" className="btn btn-primary group">
              Explore Services
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
            <Link href="#projects" className="btn btn-outline group">
              View Portfolio
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </motion.div>

          <motion.p variants={item} className="mt-10 text-sm font-medium tracking-widest text-muted">
            {SITE.tagline.toUpperCase()}
          </motion.p>
        </motion.div>

        {/* ---- Right: laptop mockup with floating cards ---- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-xl [perspective:1400px]"
        >
          {/* Glow behind laptop */}
          <div className="absolute inset-8 animate-pulse-glow rounded-full bg-primary/30 blur-[90px]" aria-hidden />

          <motion.div
            style={{ x: laptopX, y: laptopY, rotateX: laptopRotX, rotateY: laptopRotY }}
            className="relative [transform-style:preserve-3d]"
          >
            {/* Laptop */}
            <div className="relative rounded-2xl border border-[rgba(255,255,255,0.6)] bg-gradient-to-b from-slate-200 to-slate-300 p-2.5 shadow-float">
              <div className="dark-fixed relative overflow-hidden rounded-xl bg-gradient-to-br from-navy via-[#0c2a7a] to-primary">
                <div className="bg-grid-dark absolute inset-0" aria-hidden />
                {/* screen content */}
                <div className="relative flex aspect-[16/10] flex-col items-center justify-center gap-4 p-8 text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-white/10 text-3xl font-bold text-white backdrop-blur">
                    P
                  </div>
                  <p className="font-heading text-2xl font-bold tracking-[0.25em] text-white">PROVARD</p>
                  <p className="text-xs tracking-[0.3em] text-blue-200">{SITE.tagline.toUpperCase()}</p>
                  <p className="max-w-xs text-sm text-blue-100/80">
                    Digital solutions that drive real results
                  </p>
                  <span className="btn btn-white mt-1 !px-5 !py-2 text-xs">
                    <Play size={13} /> Get Started
                  </span>
                </div>
              </div>
              {/* Laptop base */}
              <div className="absolute -bottom-3 left-1/2 h-3 w-[112%] -translate-x-1/2 rounded-b-2xl rounded-t-sm bg-gradient-to-b from-slate-300 to-slate-400 shadow-lg" />
            </div>

            {/* Floating capability cards */}
            {FLOATING_CARDS.map((card) => (
              <FloatingCard key={card.label} card={card} sx={sx} sy={sy} />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        aria-hidden
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-navy/20 p-1.5">
          <motion.span
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1 rounded-full bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}

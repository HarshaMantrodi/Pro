"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { RESULTS } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

function TrendChart({ trend, positive }: { trend: number[]; positive: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const w = 220;
  const h = 80;
  const max = Math.max(...trend);
  const min = Math.min(...trend);
  const points = trend.map((v, i) => ({
    x: (i / (trend.length - 1)) * w,
    y: h - ((v - min) / (max - min)) * (h - 12) - 6,
  }));
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = `${path} L${w},${h} L0,${h} Z`;
  const stroke = positive ? "#60a5fa" : "#93c5fd";

  return (
    <svg ref={ref} viewBox={`0 0 ${w} ${h}`} className="mt-6 w-full" aria-hidden>
      <defs>
        <linearGradient id={`area-${positive}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={stroke} stopOpacity="0.35" />
          <stop offset="1" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill={`url(#area-${positive})`}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1.4, delay: 0.6 }}
      />
      <motion.path
        d={path}
        fill="none"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : {}}
        transition={{ duration: 1.8, ease: "easeInOut" }}
      />
      {points.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="3"
          fill="#fff"
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.15 * i + 0.4, duration: 0.35 }}
        />
      ))}
    </svg>
  );
}

export default function WhyProvard() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-result-counter]").forEach((el) => {
        const target = Number(el.dataset.resultCounter);
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(counter.value));
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="results"
      ref={sectionRef}
      className="dark-fixed section-pad relative overflow-hidden bg-gradient-to-b from-navy-deep via-navy to-navy-deep"
    >
      <div className="bg-grid-dark absolute inset-0 opacity-60" aria-hidden />
      <div className="absolute left-1/4 top-0 h-72 w-72 animate-blob rounded-full bg-primary/25 blur-[120px]" aria-hidden />
      <div className="absolute bottom-0 right-1/5 h-80 w-80 animate-blob rounded-full bg-accent/20 blur-[130px] [animation-delay:-8s]" aria-hidden />

      <div className="container-x relative">
        <SectionHeading
          dark
          eyebrow="Why Provard"
          title="Work That Drives"
          highlight="Real Results"
          description="We don't just deliver projects — we deliver measurable growth. Here's the average impact across our client portfolio."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RESULTS.map((result, i) => (
            <Reveal key={result.label} delay={i * 0.12}>
              <div className="glass-dark group rounded-3xl p-7 transition-all duration-500 hover:-translate-y-2 hover:border-accent/40 hover:shadow-glow">
                <p className="font-heading text-5xl font-bold text-white">
                  {result.prefix}
                  <span data-result-counter={result.value}>0</span>
                  {result.suffix}
                </p>
                <p className="mt-2 text-sm font-medium text-blue-100/70">{result.label}</p>
                <TrendChart trend={result.trend} positive={result.prefix === "+"} />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-14 flex justify-center">
          <Link href="#projects" className="btn btn-white group">
            See Case Studies
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

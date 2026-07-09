"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Camera,
  Megaphone,
  Bot,
  Code,
  PenTool,
  TrendingUp,
  LayoutDashboard,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { SERVICES } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  camera: Camera,
  megaphone: Megaphone,
  bot: Bot,
  code: Code,
  pentool: PenTool,
  trending: TrendingUp,
  dashboard: LayoutDashboard,
};

function ServiceCard({
  service,
  index,
  className = "",
}: {
  service: (typeof SERVICES)[number];
  index: number;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = ICONS[service.icon];

  const onMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: py * -7, ry: px * 9 });
  };

  return (
    <Reveal delay={(index % 3) * 0.12} className={`h-full ${className}`}>
      <div className="h-full [perspective:1000px]">
        <div
          ref={cardRef}
          onMouseMove={onMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
          className="group relative flex h-full flex-col rounded-3xl border border-navy/5 bg-white p-8 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-2 hover:shadow-float will-change-transform"
        >
          {/* Hover glow */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/[0.06] to-accent/[0.1] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 shadow-glow transition-opacity duration-500 group-hover:opacity-60" />

          <div className="relative">
            <motion.span
              whileHover={{ rotate: -8, scale: 1.08 }}
              className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-[#fff] shadow-glow"
            >
              <Icon size={24} />
            </motion.span>

            <h3 className="mt-6 text-xl font-bold text-navy">{service.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{service.description}</p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {service.items.map((it) => (
                <li
                  key={it}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary/[0.07] px-3 py-1 text-xs font-medium text-primary"
                >
                  <Check size={11} />
                  {it}
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="#contact"
            className="relative mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-primary"
          >
            Learn More
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="section-pad relative bg-mist">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Our Services"
          title="End-to-End Digital Solutions for Your"
          highlight="Business Growth"
          description="Seven specialised practices, one integrated team — engineered to take your brand from strategy to scale."
        />
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              className={
                i === SERVICES.length - 1 && SERVICES.length % 3 === 1
                  ? "md:col-span-2 lg:col-span-1 lg:col-start-2"
                  : ""
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

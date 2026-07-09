"use client";

import { Cpu } from "lucide-react";
import { TECH_STACK } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden py-2">
      <div
        className={`flex w-max items-center gap-4 pr-4 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {row.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="glass flex items-center gap-2.5 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold text-navy shadow-[0_2px_12px_-4px_rgba(8,27,90,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
          >
            <Cpu size={15} className="text-primary" />
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  const mid = Math.ceil(TECH_STACK.length / 2);

  return (
    <section className="relative overflow-hidden border-y border-navy/5 bg-white py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Tools & Technologies"
          title="Powered by a Modern"
          highlight="Tech Stack"
        />
      </div>
      <div className="space-y-5">
        <MarqueeRow items={TECH_STACK.slice(0, mid)} />
        <MarqueeRow items={TECH_STACK.slice(mid)} reverse />
      </div>
    </section>
  );
}

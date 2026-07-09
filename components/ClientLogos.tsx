"use client";

import { CLIENTS } from "@/lib/data";
import Reveal from "./ui/Reveal";

export default function ClientLogos() {
  const row = [...CLIENTS, ...CLIENTS];

  return (
    <section className="relative border-y border-navy/5 bg-white py-14" id="about">
      <div className="container-x">
        <Reveal>
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted">
            Trusted by 100+ brands across India
          </p>
        </Reveal>
      </div>
      <div className="marquee-mask overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-16 pr-16">
          {row.map((client, i) => (
            <span
              key={`${client}-${i}`}
              className="font-heading whitespace-nowrap text-2xl font-bold tracking-wide text-navy/30 transition-colors duration-300 hover:text-primary"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

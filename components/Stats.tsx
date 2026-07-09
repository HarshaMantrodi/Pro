"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STATS } from "@/lib/data";
import Reveal from "./ui/Reveal";

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
        const target = Number(el.dataset.counter);
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 2.2,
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
    <section ref={sectionRef} className="relative bg-white pb-24 pt-16">
      <div className="container-x">
        <Reveal>
          <div className="glass grid grid-cols-2 gap-y-10 rounded-3xl px-6 py-12 shadow-float md:grid-cols-4 md:px-12">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center gap-2 text-center ${
                  i !== 0 ? "md:border-l md:border-navy/10" : ""
                }`}
              >
                <p className="font-heading text-5xl font-bold text-navy md:text-6xl">
                  <span data-counter={stat.value}>0</span>
                  <span className="text-gradient">{stat.suffix}</span>
                </p>
                <p className="text-sm font-medium text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

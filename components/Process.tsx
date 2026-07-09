"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Lightbulb, Target, PenTool, Code, Rocket } from "lucide-react";
import { PROCESS } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

const ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  search: Search,
  lightbulb: Lightbulb,
  target: Target,
  pentool: PenTool,
  code: Code,
  rocket: Rocket,
};

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Animated line draws as you scroll through the timeline
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pad relative bg-mist">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Our Process"
          title="A Proven Path from Idea to"
          highlight="Impact"
          description="Six deliberate stages that turn ambition into shipped, measurable outcomes."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Track + animated line */}
          <div className="absolute left-6 top-0 h-full w-px bg-navy/10 md:left-1/2" aria-hidden />
          <div
            ref={lineRef}
            className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-primary to-accent shadow-glow md:left-1/2"
            aria-hidden
          />

          <ol className="space-y-14">
            {PROCESS.map((step, i) => {
              const Icon = ICONS[step.icon];
              const even = i % 2 === 0;
              return (
                <li key={step.step} className="relative">
                  {/* Node */}
                  <span className="absolute left-6 top-1 z-10 grid h-5 w-5 -translate-x-1/2 place-items-center md:left-1/2">
                    <span className="absolute h-5 w-5 animate-ping rounded-full bg-primary/30" />
                    <span className="relative h-3.5 w-3.5 rounded-full border-2 border-[#fff] bg-primary shadow-glow" />
                  </span>

                  <Reveal
                    direction={even ? "right" : "left"}
                    className={`ml-14 md:ml-0 md:w-[calc(50%-3rem)] ${
                      even ? "" : "md:ml-auto"
                    }`}
                  >
                    <div className="group rounded-3xl border border-navy/5 bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-float">
                      <div className="flex items-center gap-4">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent text-[#fff] shadow-glow transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                          <Icon size={20} />
                        </span>
                        <div>
                          <p className="font-heading text-xs font-bold tracking-[0.25em] text-primary">
                            STEP {step.step}
                          </p>
                          <h3 className="text-xl font-bold text-navy">{step.title}</h3>
                        </div>
                      </div>
                      <p className="mt-4 text-[15px] leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

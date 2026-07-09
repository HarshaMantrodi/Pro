"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import clsx from "clsx";
import { FAQS } from "@/lib/data";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="section-pad relative bg-white">
      <div className="container-x max-w-4xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions?"
          highlight="Answered."
          description="Everything you need to know before we start building together."
        />

        <div className="space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={faq.q} delay={i * 0.07}>
                <div
                  className={clsx(
                    "overflow-hidden rounded-2xl border transition-all duration-500",
                    isOpen
                      ? "border-primary/30 bg-primary/[0.03] shadow-float"
                      : "border-navy/8 bg-white hover:border-primary/20"
                  )}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-7 py-5 text-left"
                  >
                    <span className="font-heading text-base font-bold text-navy md:text-lg">
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={clsx(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300",
                        isOpen ? "bg-primary text-[#fff] shadow-glow" : "bg-primary/8 text-primary"
                      )}
                    >
                      <Plus size={18} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-7 pb-6 text-[15px] leading-relaxed text-muted">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

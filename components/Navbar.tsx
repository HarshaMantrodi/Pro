"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { NAV_LINKS, SERVICES } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-white/40 bg-white/70 shadow-[0_8px_32px_-12px_rgba(8,27,90,0.12)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav className="container-x flex h-[76px] items-center justify-between">
        {/* Logo */}
        <Link href="#home" className="flex shrink-0 items-center gap-2" aria-label="PROVARD home">
          <Image src="/logo.svg" alt="PROVARD" width={190} height={47} priority className="h-11 w-auto" />
        </Link>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label} className="group relative">
              <Link
                href={link.href}
                className="relative flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium text-navy/80 transition-colors hover:text-primary"
              >
                {link.label}
                {link.dropdown && (
                  <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180" />
                )}
                <span className="absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-primary transition-transform duration-300 group-hover:scale-x-100" />
              </Link>

              {/* Services dropdown */}
              {link.dropdown && (
                <div className="invisible absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 translate-y-2">
                  <div className="glass grid grid-cols-2 gap-1 rounded-2xl p-3 shadow-float">
                    {SERVICES.map((s) => (
                      <Link
                        key={s.id}
                        href="#services"
                        className="group/item rounded-xl p-3 transition-colors hover:bg-primary/5"
                      >
                        <p className="flex items-center gap-2 text-sm font-semibold text-navy">
                          {s.title}
                          <ArrowRight
                            size={13}
                            className="-translate-x-1 opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100 text-primary"
                          />
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs text-muted">{s.description}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* CTA + theme + mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link href="#contact" className="btn btn-primary !py-2.5 !px-6 hidden text-sm sm:inline-flex">
            Book Consultation
            <ArrowRight size={16} />
          </Link>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-navy/10 bg-white/70 text-navy backdrop-blur lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-white/40 bg-white/90 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-x flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-navy transition-colors hover:bg-primary/5 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <li className="px-4 pt-2 pb-3">
                <Link
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn btn-primary w-full"
                >
                  Book Consultation
                  <ArrowRight size={16} />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

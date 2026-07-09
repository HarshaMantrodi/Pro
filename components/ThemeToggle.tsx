"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import clsx from "clsx";

export default function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState<boolean | null>(null);

  // Read the class the no-flash script in layout.tsx already applied
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("provard-theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable (private mode) — theme still toggles for the session */
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={clsx(
        "grid h-11 w-11 place-items-center rounded-full border border-navy/10 bg-white/70 text-navy backdrop-blur transition-all duration-300 hover:border-primary/50 hover:text-primary",
        className
      )}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

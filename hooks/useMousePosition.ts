"use client";

import { useEffect, useState } from "react";

/**
 * Normalized mouse position across the viewport, in the range [-0.5, 0.5].
 * Useful for parallax / mouse-follow effects outside of Framer Motion values.
 */
export function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPosition({
        x: e.clientX / window.innerWidth - 0.5,
        y: e.clientY / window.innerHeight - 0.5,
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return position;
}

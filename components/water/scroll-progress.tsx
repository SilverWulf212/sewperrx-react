"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  color?: string;
};

export function ScrollProgress({ className, color }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const update = (): void => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      const clamped = Math.min(1, Math.max(0, progress));
      node.style.transform = `scaleX(${clamped})`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden
      ref={ref}
      className={cn(
        "fixed inset-x-0 top-0 z-[100] h-[2px] origin-left",
        className
      )}
      style={{
        background: color ?? "var(--color-bio)",
        transform: "scaleX(0)",
        willChange: "transform",
        boxShadow: "0 0 8px var(--color-bio)",
      }}
    />
  );
}

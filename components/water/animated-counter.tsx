"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  value: number;
  duration?: number;
  format?: (n: number) => string;
  className?: string;
  threshold?: number;
};

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

export function AnimatedCounter({
  value,
  duration = 1200,
  format,
  className,
  threshold = 0.4,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayed, setDisplayed] = useState<number>(0);
  const triggeredRef = useRef<boolean>(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let rafId: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || triggeredRef.current) continue;
          triggeredRef.current = true;
          observer.disconnect();

          const reduced =
            typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

          if (reduced) {
            setDisplayed(value);
            return;
          }

          const start = performance.now();
          const tick = (now: number): void => {
            const elapsed = now - start;
            const t = Math.min(1, elapsed / duration);
            const eased = easeOutCubic(t);
            setDisplayed(eased * value);
            if (t < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [value, duration, threshold]);

  return (
    <span ref={ref} className={className}>
      {format ? format(displayed) : String(displayed)}
    </span>
  );
}

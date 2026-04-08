"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
};

const LEAVE_TRANSITION = "transform 200ms ease-out";

// Compute capability ONCE at module level via lazy state init — this avoids
// the cascading-render lint warning that fires when setState is called
// synchronously inside an effect on first mount. We still gate on
// `typeof window` so SSR returns false (no tilt) and the browser then
// hydrates with the real value.
function detectEnabled(): boolean {
  if (typeof window === "undefined") return false;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return canHover && !reduced;
}

// Note: if `children` apply their own `transition: transform`, they will fight
// with this wrapper's transform. Wrap such children in an extra div if needed.
export function TiltCard({
  children,
  className,
  maxTilt = 6,
  scale = 1.02,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  // Lazy initializer runs once per mount; no setState-in-effect.
  const [enabled] = useState<boolean>(detectEnabled);

  useEffect(() => {
    if (!enabled) return;
    const node = ref.current;
    if (!node) return;

    const handleMove = (e: MouseEvent): void => {
      const rect = node.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      node.style.transition = "none";
      node.style.transform = `perspective(1000px) rotateX(${(-y * maxTilt).toFixed(3)}deg) rotateY(${(x * maxTilt).toFixed(3)}deg) scale(${scale})`;
    };

    const handleLeave = (): void => {
      node.style.transition = LEAVE_TRANSITION;
      node.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
    };

    node.addEventListener("mousemove", handleMove);
    node.addEventListener("mouseleave", handleLeave);

    return () => {
      node.removeEventListener("mousemove", handleMove);
      node.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, maxTilt, scale]);

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}

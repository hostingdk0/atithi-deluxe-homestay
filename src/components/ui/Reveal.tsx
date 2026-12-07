"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Direction = "up" | "left" | "right" | "none";

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  scale,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const dirClass =
    direction === "left"
      ? "reveal-left"
      : direction === "right"
        ? "reveal-right"
        : direction === "none"
          ? "reveal-fade"
          : "reveal-up";

  const style: CSSProperties | undefined =
    delay > 0 || scale != null
      ? {
          ...(delay > 0 ? { transitionDelay: `${delay}s` } : {}),
          ...(scale != null
            ? { ["--reveal-scale" as string]: String(scale) }
            : {}),
        }
      : undefined;

  return (
    <div ref={ref} className={cn("reveal", dirClass, visible && "is-revealed", className)} style={style}>
      {children}
    </div>
  );
}

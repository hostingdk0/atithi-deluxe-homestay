"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function InfiniteMarquee<T>({
  items,
  renderItem,
  duration,
  className,
  fadeColor = "#ffffff",
  staticClassName,
  pauseOnHover = false,
  accessiblePause = false,
  pauseLabel = "scrolling content",
}: {
  items: readonly T[];
  renderItem: (item: T, index: number, cloned: boolean) => ReactNode;
  duration: string;
  className?: string;
  fadeColor?: string;
  staticClassName?: string;
  pauseOnHover?: boolean;
  accessiblePause?: boolean;
  pauseLabel?: string;
}) {
  const [reduce, setReduce] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (reduce) {
    return (
      <div className={cn("flex flex-wrap justify-center gap-4", staticClassName)}>
        {items.map((item, index) => renderItem(item, index, false))}
      </div>
    );
  }

  const sequence = [...items, ...items];

  return (
    <div className="relative">
      {accessiblePause ? (
        <button
          type="button"
          aria-pressed={paused}
          aria-label={paused ? `Resume ${pauseLabel}` : `Pause ${pauseLabel}`}
          className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-2 focus:z-10 focus:rounded-full focus:border focus:border-line focus:bg-white focus:px-3.5 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-charcoal"
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? "Resume" : "Pause"} {pauseLabel}
        </button>
      ) : null}
      <div
        className={cn("marquee-mask marquee-fade", className)}
        style={{ ["--marquee-fade-color" as string]: fadeColor }}
        onMouseEnter={pauseOnHover ? () => setPaused(true) : undefined}
        onMouseLeave={pauseOnHover ? () => setPaused(false) : undefined}
      >
        <div
          className={cn("marquee-track items-stretch", paused && "marquee-is-paused")}
          style={{ ["--marquee-duration" as string]: duration }}
        >
          {sequence.map((item, index) => {
            const cloned = index >= items.length;
            const sourceIndex = cloned ? index - items.length : index;
            const identity =
              item && typeof item === "object" && "id" in item
                ? String((item as { id: string | number }).id)
                : String(sourceIndex);
            return (
              <div
                key={`${cloned ? "clone" : "item"}-${identity}`}
                className="flex shrink-0 self-stretch"
                aria-hidden={cloned || undefined}
              >
                {renderItem(item, index, cloned)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

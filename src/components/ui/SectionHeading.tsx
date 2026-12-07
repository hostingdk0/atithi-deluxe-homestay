import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  tone = "charcoal",
  compact = false,
  className,
  titleClassName,
}: {
  label?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  tone?: "navy" | "charcoal" | "white";
  compact?: boolean;
  className?: string;
  titleClassName?: string;
}) {
  const light = tone === "white";

  return (
    <Reveal>
      <div
        className={cn(
          "max-w-3xl",
          align === "center" ? "mx-auto text-center" : "text-left",
          className,
        )}
      >
        {label ? (
          <p
            className={cn(
              "text-xs font-semibold tracking-[0.28em] text-orange",
              compact ? "mb-1.5" : "mb-3",
            )}
          >
            {label}
          </p>
        ) : null}
        <h2
          className={cn(
            "font-display font-semibold leading-tight text-charcoal",
            compact
              ? "text-[1.85rem] sm:text-4xl"
              : "text-3xl sm:text-4xl lg:text-[2.75rem]",
            light ? "text-white" : "text-charcoal",
            titleClassName,
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              compact ? "mt-1.5 text-sm leading-6 sm:text-base" : "mt-4 text-base leading-7 sm:text-lg",
              light ? "text-white/80" : "text-muted",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

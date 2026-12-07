import Image from "next/image";
import { cn } from "@/lib/cn";

export function BrandLogo({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <a
      href="#home"
      className={cn("brand-logo group flex items-center gap-3", className)}
      aria-label="Atithi Deluxe Homestay home"
    >
      <span
        className={cn(
          "relative h-12 w-12 shrink-0 overflow-hidden rounded-[10px]",
          inverted ? "ring-1 ring-white/15" : "ring-1 ring-line",
        )}
      >
        <Image
          src="/images/brand/statue-of-unity.jpg"
          alt=""
          width={335}
          height={335}
          className="h-full w-full object-cover object-center"
          sizes="48px"
          priority
          aria-hidden="true"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.42rem] font-semibold tracking-[0.08em] sm:text-[1.5rem]",
            inverted ? "text-white" : "text-charcoal",
          )}
        >
          ATITHI
        </span>
        <span
          className={cn(
            "mt-1.5 text-[0.64rem] font-semibold tracking-[0.22em]",
            inverted ? "text-white/70" : "text-charcoal/65",
          )}
        >
          DELUXE HOMESTAY
        </span>
      </span>
    </a>
  );
}

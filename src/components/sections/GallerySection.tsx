"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryFilters, galleryItems, type GalleryCategory } from "@/config/gallery";
import { cn } from "@/lib/cn";

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategory>("destination");
  const [active, setActive] = useState<number | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const items = useMemo(
    () => galleryItems.filter((item) => item.category === filter),
    [filter],
  );

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(() => {
    setActive((current) =>
      current === null ? current : (current + items.length - 1) % items.length,
    );
  }, [items.length]);
  const next = useCallback(() => {
    setActive((current) =>
      current === null ? current : (current + 1) % items.length,
    );
  }, [items.length]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, close, next, prev]);

  const current = active !== null ? items[active] : null;

  return (
    <section id="gallery" className="scroll-section bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="A CLOSER LOOK"
          title="Explore Our Stay and Destination"
        />
        <div className="mt-8 flex justify-center gap-3">
          {galleryFilters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setFilter(item.id);
                setActive(null);
              }}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition duration-300",
                filter === item.id
                  ? "bg-charcoal text-white"
                  : "bg-cream text-charcoal hover:bg-mist",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="gallery-masonry mt-10">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <figure className="overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  className="group relative block w-full overflow-hidden"
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    loading="lazy"
                    unoptimized={item.image.src.startsWith("/images/rooms/")}
                    className="w-full object-cover transition duration-[350ms] group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-charcoal/0 transition duration-300 group-hover:bg-charcoal/35" />
                  <span className="pointer-events-none absolute inset-0 grid place-items-center opacity-0 transition duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-7 w-7 text-white" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal-dark/80 to-transparent p-4 text-left text-sm font-medium text-white">
                    {item.title}
                  </span>
                </button>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {current ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal-dark/92 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={close}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            onClick={close}
          >
            <X />
          </button>
          <button
            type="button"
            aria-label="Previous image"
            className="absolute left-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            onClick={(event) => {
              event.stopPropagation();
              prev();
            }}
          >
            <ChevronLeft />
          </button>
          <div
            className="max-h-[85vh] max-w-5xl"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={(event) => setTouchStart(event.changedTouches[0]?.clientX ?? null)}
            onTouchEnd={(event) => {
              if (touchStart === null) return;
              const delta = event.changedTouches[0].clientX - touchStart;
              if (delta > 50) prev();
              if (delta < -50) next();
              setTouchStart(null);
            }}
          >
            <Image
              src={current.image.src}
              alt={current.image.alt}
              width={current.image.width}
              height={current.image.height}
              className="max-h-[80vh] w-auto rounded-2xl object-contain"
            />
            <p className="mt-3 text-center text-sm text-white">{current.title}</p>
          </div>
          <button
            type="button"
            aria-label="Next image"
            className="absolute right-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            onClick={(event) => {
              event.stopPropagation();
              next();
            }}
          >
            <ChevronRight />
          </button>
        </div>
      ) : null}
    </section>
  );
}

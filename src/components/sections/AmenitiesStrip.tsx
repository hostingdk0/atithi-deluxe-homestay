"use client";

import { AmenityIcon } from "@/components/ui/AmenityIcon";
import { InfiniteMarquee } from "@/components/ui/InfiniteMarquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { amenities } from "@/config/amenities";

export function AmenitiesStrip() {
  return (
    <section id="amenities" className="scroll-section bg-white pt-12 pb-16 sm:pt-20 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="COMFORT & CONVENIENCE"
          title="Our Amenities"
          description="Everything you need for a comfortable and relaxing stay."
        />
      </div>
      <Reveal delay={0.12} className="mt-10 sm:mt-12">
        <InfiniteMarquee
          items={amenities}
          duration="26s"
          fadeColor="#ffffff"
          pauseOnHover
          staticClassName="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          renderItem={(item) => (
            <article className="mx-2.5 flex h-[4.75rem] w-[min(20.5rem,calc(100vw-3rem))] items-center gap-4 rounded-[16px] border border-line bg-white px-5 shadow-[0_8px_24px_rgba(25,27,30,0.05)] sm:w-[21.5rem] lg:w-[23rem]">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream text-charcoal">
                <AmenityIcon id={item.id} className="h-5 w-5" />
              </span>
              <p className="text-sm font-semibold text-charcoal sm:text-[0.95rem]">
                {item.label}
              </p>
            </article>
          )}
        />
      </Reveal>
    </section>
  );
}

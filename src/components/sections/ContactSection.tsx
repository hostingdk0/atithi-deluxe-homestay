"use client";

import { MapPin, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { mapsDirectionsUrl, mapsEmbedUrl, messages, whatsappUrl } from "@/lib/links";

const actionButton =
  "inline-flex h-12 min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 text-sm font-semibold leading-none transition duration-300 hover:-translate-y-0.5";

export function ContactSection() {
  const [showMap, setShowMap] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="scroll-section bg-mist py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="GET IN TOUCH"
          title="Find Us in Ekta Nagar"
          description="Planning your visit to the Statue of Unity? Contact us directly for room availability and booking enquiries."
        />
        <div className="mt-8 grid items-stretch gap-6 sm:mt-10 lg:grid-cols-2 lg:gap-8">
          <Reveal direction="left" className="h-full">
            <div className="flex h-full flex-col rounded-[20px] border border-line bg-white px-6 py-7 transition duration-300 hover:-translate-y-0.5 hover:border-line sm:px-8 sm:py-8">
              <h3 className="font-display text-[1.65rem] font-semibold leading-tight tracking-tight text-charcoal sm:text-[1.85rem]">
                {siteConfig.name}
              </h3>
              <a
                href={siteConfig.telHref}
                className="group/phone mt-7 flex items-center gap-3.5 text-charcoal transition duration-300 hover:text-orange"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream text-charcoal transition duration-300 group-hover/phone:text-orange">
                  <Phone className="h-[18px] w-[18px]" />
                </span>
                <span className="text-[1.55rem] font-semibold tracking-tight sm:text-[1.75rem]">
                  {siteConfig.phoneDisplay}
                </span>
              </a>
              <div className="mt-6 flex items-start gap-3.5 text-charcoal">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream">
                  <MapPin className="h-[18px] w-[18px]" />
                </span>
                <address className="pt-0.5 text-[0.95rem] not-italic leading-7 text-muted sm:text-base sm:leading-7">
                  {siteConfig.streetAddress}
                  <br />
                  {siteConfig.locality}
                  <br />
                  Dist. Narmada – {siteConfig.postalCode}
                  <br />
                  {siteConfig.region}, {siteConfig.country}.
                </address>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:mt-auto sm:pt-8 lg:flex-row">
                <a
                  href={whatsappUrl(messages.enquire)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${actionButton} bg-whatsapp text-white hover:opacity-90`}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href={siteConfig.telHref}
                  className={`${actionButton} bg-charcoal text-white hover:bg-charcoal-mid`}
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
                <a
                  href={mapsDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${actionButton} bg-orange text-white hover:bg-orange-hover`}
                >
                  <MapPin className="h-4 w-4" />
                  Get Directions
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal direction="right" className="h-full">
            <div
              ref={ref}
              className="relative h-full min-h-[280px] overflow-hidden rounded-[20px] border border-line bg-white transition duration-300 hover:-translate-y-0.5 sm:min-h-[320px] lg:min-h-full"
            >
              {showMap ? (
                <iframe
                  title="Atithi Deluxe Homestay location map"
                  src={mapsEmbedUrl()}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : (
                <div className="grid h-full min-h-[280px] place-items-center bg-white text-sm text-muted sm:min-h-[320px] lg:min-h-full">
                  Loading map…
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

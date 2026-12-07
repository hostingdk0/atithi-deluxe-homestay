"use client";

import { MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { footerAttractions, footerLinks, siteConfig } from "@/config/site";
import { mapsSearchUrl, messages, whatsappUrl } from "@/lib/links";

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  const maps = mapsSearchUrl();

  return (
    <footer className="bg-charcoal-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <BrandLogo inverted />
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">
            Comfortable accommodation for your visit to the Statue of Unity in
            Ekta Nagar, Gujarat.
          </p>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold tracking-[0.2em] text-orange">
            QUICK LINKS
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition hover:text-orange">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold tracking-[0.2em] text-orange">
            NEARBY ATTRACTIONS
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {footerAttractions.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="transition hover:text-orange">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-semibold tracking-[0.2em] text-orange">
            CONTACT
          </h2>
          <a
            href={siteConfig.telHref}
            className="mt-4 block text-sm font-semibold text-white transition hover:text-orange"
          >
            {siteConfig.phoneDisplay}
          </a>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/70">
            {siteConfig.addressLine}
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={whatsappUrl(messages.defaultBooking)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-full bg-whatsapp text-white transition hover:scale-105"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.telHref}
              aria-label="Call"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={maps}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Google Maps"
              className="grid h-10 w-10 place-items-center rounded-full bg-orange text-white transition hover:bg-orange-hover"
            >
              <MapPin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 pb-24 md:pb-0">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 py-5 text-center text-xs text-white/55 sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8">
          <p>
            © {year} {siteConfig.name}. All Rights Reserved.
          </p>
          <p>
            <span className="text-white/45">Developed by </span>
            <a
              href={siteConfig.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="dev-credit-link"
            >
              {siteConfig.developerName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

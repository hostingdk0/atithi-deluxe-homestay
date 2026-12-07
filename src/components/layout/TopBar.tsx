import { MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/config/site";
import { mapsSearchUrl, messages, whatsappUrl } from "@/lib/links";

export function TopBar() {
  const maps = mapsSearchUrl();

  return (
    <div className="enter-fade relative z-40 bg-charcoal-dark text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-[12px] sm:px-6 lg:px-8">
        <a
          href={maps}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-0 items-center gap-2 text-white/90 transition hover:text-white"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 text-orange" />
          <span className="truncate md:hidden">{siteConfig.addressMobile}</span>
          <span className="hidden truncate md:inline">{siteConfig.addressTopBar}</span>
        </a>
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <a
            href={siteConfig.telHref}
            className="flex items-center gap-1.5 text-white/90 transition hover:text-white"
          >
            <Phone className="h-3.5 w-3.5 text-orange" />
            <span className="hidden sm:inline">{siteConfig.phoneDisplay}</span>
          </a>
          <a
            href={whatsappUrl(messages.defaultBooking)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="text-whatsapp transition hover:opacity-80"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <a
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open location in Google Maps"
            className="text-white/90 transition hover:text-white"
          >
            <MapPin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

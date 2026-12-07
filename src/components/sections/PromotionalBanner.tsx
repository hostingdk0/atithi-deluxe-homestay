import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { messages, whatsappUrl } from "@/lib/links";

export function PromotionalBanner() {
  const photo = images.statueLandscape;

  return (
    <section
      className="parallax-banner relative isolate overflow-hidden bg-charcoal-dark py-24 sm:py-32"
      style={{
        backgroundImage: `linear-gradient(rgba(25,27,30,0.64), rgba(25,27,30,0.64)), url(${photo.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-white sm:text-5xl">
          Explore the Statue of Unity. Stay in Comfort.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base text-white/80 sm:text-lg">
          Make your Ekta Nagar journey memorable with a comfortable stay at
          Atithi Deluxe Homestay.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappUrl(messages.bookYourStay)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-6 py-3.5 text-sm"
          >
            <WhatsAppIcon />
            Book Your Stay on WhatsApp
          </a>
          <a
            href={siteConfig.telHref}
            className="btn-secondary px-6 py-3.5 text-sm"
          >
            <Phone className="h-4 w-4" />
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  );
}

import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/config/site";
import { messages, whatsappUrl } from "@/lib/links";

export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={siteConfig.telHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-charcoal px-3 py-3 text-sm font-semibold text-white transition hover:bg-charcoal-mid"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <a
          href={whatsappUrl(messages.enquire)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-3 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp Enquiry
        </a>
      </div>
    </div>
  );
}

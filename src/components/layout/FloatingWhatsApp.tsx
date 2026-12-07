"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { messages, whatsappUrl } from "@/lib/links";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <a
      href={whatsappUrl(messages.defaultBooking)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Need help? Chat with us on WhatsApp"
      className={`group fixed right-5 bottom-6 z-40 hidden md:flex items-center ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } transition duration-500`}
    >
      <span className="mr-3 hidden rounded-full bg-charcoal px-4 py-2 text-sm text-white opacity-0 shadow-lg transition group-hover:opacity-100 lg:block">
        Need help? Chat with us.
      </span>
      <span className="wa-pulse grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-white shadow-[0_12px_30px_rgba(37,211,102,0.45)] transition duration-300 group-hover:scale-110">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
    </a>
  );
}

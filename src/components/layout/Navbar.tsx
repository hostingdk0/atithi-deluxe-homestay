"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/cn";
import { messages, whatsappUrl } from "@/lib/links";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "enter-down sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow duration-300",
        scrolled
          ? "border-line shadow-[0_8px_30px_rgba(25,27,30,0.08)]"
          : "border-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="enter-fade delay-2">
          <BrandLogo />
        </div>
        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Primary">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={cn("nav-link enter-fade text-sm font-medium", `delay-${Math.min(index + 3, 9)}`)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="enter-fade delay-8 flex items-center gap-3">
          <a
            href={whatsappUrl(messages.bookYourStay)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-4 py-2.5 text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Book Your Stay</span>
            <span className="sm:hidden">Book</span>
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line text-charcoal transition hover:border-orange hover:text-orange lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <div
        id="mobile-nav"
        className={cn(
          "lg:hidden",
          open ? "block border-t border-line bg-white" : "hidden",
        )}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-base font-medium text-charcoal transition hover:bg-cream hover:text-orange"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

import { MapPin } from "lucide-react";
import { BookingEnquiryForm } from "@/components/sections/BookingEnquiryForm";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { messages, whatsappUrl } from "@/lib/links";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-charcoal-dark text-white"
    >
      <HeroVideo />

      <div className="relative mx-auto grid min-h-[calc(86svh-5.5rem)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
        <div>
          <p className="enter-up delay-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold tracking-[0.22em] text-white/90">
            <MapPin className="h-3.5 w-3.5 text-orange" />
            EKTA NAGAR, GUJARAT
          </p>
          <h1 className="enter-up delay-3 mt-5 max-w-2xl font-display text-4xl font-normal leading-[1.18] tracking-tight sm:text-5xl lg:text-[3.45rem] lg:leading-[1.16]">
            Your Comfortable Stay Near the{" "}
            <span className="font-extrabold text-orange sm:whitespace-nowrap">
              Statue of Unity
            </span>
          </h1>
          <p className="enter-up delay-4 mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
            Experience a comfortable and welcoming stay at Atithi Deluxe Homestay
            in Ekta Nagar. Discover the Statue of Unity and nearby attractions
            while enjoying air-conditioned accommodation with essential amenities.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl(messages.bookYourStay)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary enter-up delay-5 px-6 py-3.5 text-sm"
            >
              <WhatsAppIcon />
              Book Your Stay
            </a>
            <a
              href="#rooms"
              className="btn-secondary enter-up delay-6 px-6 py-3.5 text-sm"
            >
              Explore Our Rooms
            </a>
          </div>
        </div>
        <div className="enter-right delay-4 lg:w-full lg:max-w-md lg:justify-self-end">
          <BookingEnquiryForm />
        </div>
      </div>
    </section>
  );
}

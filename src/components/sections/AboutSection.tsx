import Image from "next/image";
import { Home, MapPin, Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { aboutFeatures } from "@/config/amenities";
import { images } from "@/config/images";
import { messages, whatsappUrl } from "@/lib/links";

const featureIcons = {
  accommodation: Home,
  families: Users,
  location: MapPin,
} as const;

export function AboutSection() {
  const photo = images.statueClose;

  return (
    <section id="about" className="scroll-section bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal direction="left">
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-24 w-24 rounded-3xl bg-orange/15" />
            <div className="relative overflow-hidden rounded-[28px] shadow-[0_24px_60px_rgba(25,27,30,0.12)]">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                className="h-[34rem] w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
        <Reveal direction="right" delay={0.08}>
          <p className="text-xs font-semibold tracking-[0.28em] text-orange">
            WELCOME TO ATITHI DELUXE HOMESTAY
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal sm:text-4xl lg:text-[2.7rem]">
            Your Home Away From Home in Ekta Nagar
          </h2>
          <p className="mt-5 text-base leading-7 text-muted">
            Atithi Deluxe Homestay offers a welcoming and comfortable
            accommodation option for travellers visiting the Statue of Unity.
            Located in Ekta Nagar, our homestay features air-conditioned Quad
            Sharing Deluxe and Trio Sharing Deluxe rooms, making it a convenient
            choice for families and groups.
          </p>
          <p className="mt-4 text-base leading-7 text-muted">
            Whether you are planning a short weekend getaway or exploring the
            beautiful attractions around Kevadiya, Atithi Deluxe Homestay
            provides essential amenities for your stay.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {aboutFeatures.map((feature, index) => {
              const Icon = featureIcons[feature.id];
              return (
                <Reveal key={feature.id} delay={0.12 + index * 0.08}>
                  <div className="h-full rounded-2xl border border-line bg-cream p-4">
                    <Icon className="h-5 w-5 text-orange" />
                    <p className="mt-3 text-sm font-semibold text-charcoal">
                      {feature.title}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <a
            href={whatsappUrl(messages.enquire)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8 px-6 py-3.5 text-sm"
          >
            <WhatsAppIcon />
            Enquire on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}

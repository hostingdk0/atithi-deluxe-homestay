import Image from "next/image";
import { Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { rooms } from "@/config/rooms";
import { whatsappUrl } from "@/lib/links";

export function RoomsSection() {
  return (
    <section
      id="rooms"
      className="scroll-section flex flex-col justify-center bg-cream py-10 lg:min-h-[calc(100svh-var(--header-offset))] lg:py-9"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          compact
          label="STAY IN COMFORT"
          title="Available Room Types"
          description="Comfortable accommodation for your visit to the Statue of Unity."
          titleClassName="font-bold"
        />
        <div className="mt-6 grid items-stretch gap-6 lg:mt-7 lg:grid-cols-2 lg:gap-8">
          {rooms.map((room, index) => {
            const image = room.image;
            const illustrative = Boolean(image.illustrative ?? image.placeholder);

            return (
              <Reveal key={room.id} delay={index * 0.08} scale={0.98} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_10px_28px_rgba(25,27,30,0.07)] transition duration-[350ms] hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(25,27,30,0.12)]">
                  <div className="relative overflow-hidden">
                    <Image
                      src={room.image.src}
                      alt={room.image.alt}
                      width={room.image.width}
                      height={room.image.height}
                      unoptimized
                      className="h-60 w-full object-cover transition duration-[350ms] group-hover:scale-[1.04] lg:h-[252px]"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-charcoal/90 px-3 py-1.5 text-xs font-semibold text-white">
                      <Users className="h-3.5 w-3.5" />
                      {room.occupancyLabel}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                    {illustrative ? (
                      <p className="mb-2 text-[11px] font-medium tracking-wide text-muted">
                        Illustrative room photo
                      </p>
                    ) : null}
                    <h3 className="font-display text-[1.65rem] font-semibold tracking-tight text-charcoal transition duration-[350ms] group-hover:text-orange sm:text-[1.75rem] lg:text-[2.15rem]">
                      {room.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                      {room.description}
                    </p>
                    <a
                      href={whatsappUrl(room.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary mt-5 w-full px-5 py-3 text-sm transition duration-[350ms] group-hover:brightness-105 group-hover:shadow-[0_8px_18px_rgba(255,101,0,0.28)]"
                    >
                      <WhatsAppIcon />
                      Enquire About This Room
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

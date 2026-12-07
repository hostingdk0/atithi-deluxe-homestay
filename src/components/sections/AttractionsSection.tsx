import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { attractions } from "@/config/attractions";

export function AttractionsSection() {
  return (
    <section id="attractions" className="scroll-section bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="EXPLORE EKTA NAGAR"
          title="Discover the Wonders Around You"
          description="Make the most of your visit by exploring some of the most popular attractions around the Statue of Unity."
        />
        <div className="mt-12 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {attractions.map((item, index) => (
            <Reveal key={item.id} delay={(index % 3) * 0.08} className="h-full">
              <article className="group flex h-full cursor-default flex-col overflow-hidden rounded-[18px] bg-cream shadow-[0_12px_32px_rgba(25,27,30,0.06)] transition duration-[350ms] hover:-translate-y-[5px] hover:shadow-[0_20px_44px_rgba(25,27,30,0.12)]">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    className="h-full w-full object-cover transition duration-[350ms] group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-semibold text-charcoal transition duration-[350ms] group-hover:text-orange">
                    {item.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

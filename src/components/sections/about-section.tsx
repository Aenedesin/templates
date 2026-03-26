import Image from "next/image";
import { Check } from "lucide-react";

import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Sobre la barberia"
            title={siteConfig.about.title}
            description={siteConfig.about.description}
          />

          <ul className="mt-10 grid gap-4">
            {siteConfig.about.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex rounded-2xl bg-[color:rgba(30,75,55,0.08)] p-2 text-[var(--color-primary)]">
                  <Check size={18} />
                </span>
                <span className="text-base leading-8 text-[color:rgba(21,21,21,0.74)]">
                  {bullet}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative overflow-hidden rounded-[34px] border border-black/6 bg-white shadow-[0_28px_90px_rgba(21,21,21,0.08)]">
          <div className="relative h-[360px] sm:h-[430px]">
            <Image
              src={siteConfig.about.image.src}
              alt={siteConfig.about.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

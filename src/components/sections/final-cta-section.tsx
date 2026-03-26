import { CalendarDays, MessageCircle } from "lucide-react";

import { siteConfig } from "@/config/site";

export function FinalCtaSection() {
  return (
    <section className="section-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[36px] border border-black/6 bg-[var(--color-text)] p-10 text-white shadow-[0_30px_90px_rgba(21,21,21,0.12)]">
          <p className="text-sm uppercase tracking-[0.28em] text-[var(--color-accent)]">
            America Barber Club
          </p>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl">
            {siteConfig.finalCta.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
            {siteConfig.finalCta.subtitle}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href={siteConfig.finalCta.primaryCta.href} className="btn-accent justify-center">
              <CalendarDays size={18} />
              {siteConfig.finalCta.primaryCta.label}
            </a>
            <a
              href={siteConfig.finalCta.secondaryCta.href}
              className="btn-secondary justify-center border-white/14 bg-white/8 text-white hover:bg-white/12"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              {siteConfig.finalCta.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

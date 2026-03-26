import Image from "next/image";
import { CalendarDays, MessageCircle } from "lucide-react";

import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section id="inicio" className="hero-shell">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center">
          <div className="mb-6 flex flex-wrap gap-3">
            {siteConfig.badges.map((badge) => (
              <span key={badge} className="badge-chip">
                {badge}
              </span>
            ))}
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-secondary)]">
            {siteConfig.category}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[0.95] text-[var(--color-text)] sm:text-6xl lg:text-7xl">
            {siteConfig.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[color:rgba(21,21,21,0.72)] sm:text-xl">
            {siteConfig.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href={siteConfig.hero.primaryCta.href} className="btn-primary justify-center">
              <CalendarDays size={18} />
              {siteConfig.hero.primaryCta.label}
            </a>
            <a
              href={siteConfig.hero.secondaryCta.href}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary justify-center"
            >
              <MessageCircle size={18} />
              {siteConfig.hero.secondaryCta.label}
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <InfoStat title="Horario" value={siteConfig.hoursLabel} />
            <InfoStat title="Direccion" value={siteConfig.addressLabel} />
            <InfoStat title="Contacto" value="WhatsApp directo" />
          </div>
        </div>

        <div className="relative">
          <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-[color:rgba(233,217,166,0.65)] blur-3xl" />
          <div className="absolute -left-4 bottom-12 h-32 w-32 rounded-full bg-[color:rgba(47,107,78,0.24)] blur-3xl" />

          <div className="relative overflow-hidden rounded-[34px] border border-black/6 bg-[var(--color-primary)] p-3 shadow-[0_28px_90px_rgba(30,75,55,0.24)]">
            <div className="relative h-[420px] overflow-hidden rounded-[28px] sm:h-[560px]">
              <Image
                src={siteConfig.hero.image.src}
                alt={siteConfig.hero.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:rgba(21,21,21,0.68)] via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="glass-panel max-w-sm">
                  <p className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent)]">
                    Reserva online
                  </p>
                  <p className="mt-3 text-2xl font-semibold text-white">
                    Experiencia premium, simple y confiable.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoStat({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-[26px] border border-black/6 bg-white/72 p-5 shadow-[0_16px_40px_rgba(21,21,21,0.06)] backdrop-blur">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:rgba(21,21,21,0.55)]">
        {title}
      </p>
      <p className="mt-2 text-base font-medium leading-7 text-[var(--color-text)]">
        {value}
      </p>
    </div>
  );
}

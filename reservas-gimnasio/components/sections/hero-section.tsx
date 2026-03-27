import Image from "next/image";
import { Check, ChevronRight, CreditCard } from "lucide-react";

import { siteConfig } from "@/config/site";
import { plans } from "@/config/plans";

export function HeroSection() {
  return (
    <section id="inicio" className="hero-shell relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={siteConfig.hero.image.src}
          alt={siteConfig.hero.image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/55 to-[color:rgba(5,7,10,0.95)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,158,11,0.20),transparent_36%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="animate-rise">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-white/6 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/80 shadow-[0_18px_60px_rgba(0,0,0,0.55)]">
              <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
              {siteConfig.categoryLabel}
            </p>

            <h1 className="mt-7 max-w-2xl font-display text-6xl leading-[0.88] tracking-[0.06em] text-white sm:text-7xl lg:text-8xl">
              {siteConfig.hero.title}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/78">
              Entrena con orden: reserva tu clase, llega a tiempo y aprovecha cada sesion. Planes claros, entrenadores expertos y un estudio urbano pensado para rendimiento.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {siteConfig.hero.subtitleLines.map((line) => (
                <div
                  key={line}
                  className="flex items-start gap-3 rounded-[22px] border border-white/12 bg-white/6 p-4 shadow-[0_18px_55px_rgba(0,0,0,0.45)]"
                >
                  <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-black/35 text-[var(--color-accent)]">
                    <Check size={18} />
                  </span>
                  <p className="text-sm leading-7 text-white/80">{line}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href={siteConfig.hero.primaryCta.href}
                className="btn-primary focus-ring justify-center"
              >
                {siteConfig.hero.primaryCta.label}
                <ChevronRight size={18} />
              </a>
              <a
                href={siteConfig.hero.secondaryCta.href}
                className="btn-secondary focus-ring justify-center"
              >
                <CreditCard size={18} />
                {siteConfig.hero.secondaryCta.label}
              </a>
            </div>
          </div>

          <div className="animate-rise [animation-delay:120ms]">
            <div className="rounded-[var(--radius-2xl)] border border-white/12 bg-black/35 p-6 shadow-[var(--shadow-lift)] backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                  Plan recomendado
                </p>
                <span className="rounded-full bg-[var(--color-accent)] px-3 py-1 text-xs font-semibold text-black">
                  Popular
                </span>
              </div>

              <p className="mt-3 font-display text-5xl tracking-[0.08em] text-white">
                {plans.find((plan) => plan.featured)?.name ?? "Plan mensual"}
              </p>
              <p className="mt-2 text-sm text-white/75">
                {plans.find((plan) => plan.featured)?.description ??
                  "Tu base para crear habito y mejorar semana a semana."}
              </p>

              <div className="mt-6 grid gap-3">
                {plans
                  .filter((plan) => plan.featured)
                  .flatMap((plan) => plan.features.slice(0, 3))
                  .map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white/80"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                      {feature}
                    </div>
                  ))}
              </div>

              <a
                href={siteConfig.hero.secondaryCta.href}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/6 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Ver todos los planes
                <ChevronRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

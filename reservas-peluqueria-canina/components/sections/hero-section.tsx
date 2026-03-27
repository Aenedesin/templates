import Image from "next/image";
import { CalendarDays, Heart, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";

import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section id="inicio" className="hero-shell">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center animate-rise">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[color:rgba(var(--color-text-rgb),0.08)] bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[color:rgba(var(--color-text-rgb),0.72)] shadow-[0_16px_50px_rgba(var(--color-text-rgb),0.06)]">
            <span className="h-2 w-2 rounded-full bg-[var(--color-secondary)]" />
            {siteConfig.categoryLabel}
          </p>

          <h1 className="mt-6 max-w-2xl font-display text-5xl leading-[1.02] text-[var(--color-text)] sm:text-6xl lg:text-7xl">
            {siteConfig.hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-[color:rgba(var(--color-text-rgb),0.72)]">
            Baño, corte y cuidado con cariño y experiencia. Reserva en segundos y confirma por WhatsApp para que tu mascota salga limpia, comoda y preciosa.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[26px] border border-black/6 bg-white/80 p-4 shadow-[var(--shadow-soft)]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)]">
                <Heart size={16} />
                Trato con calma
              </div>
              <p className="mt-2 text-xs leading-5 text-[color:rgba(var(--color-text-rgb),0.64)]">
                Ideal para mascotas sensibles.
              </p>
            </div>
            <div className="rounded-[26px] border border-black/6 bg-white/80 p-4 shadow-[var(--shadow-soft)]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)]">
                <ShieldCheck size={16} />
                Higiene y cuidado
              </div>
              <p className="mt-2 text-xs leading-5 text-[color:rgba(var(--color-text-rgb),0.64)]">
                Ambiente limpio y profesional.
              </p>
            </div>
            <div className="rounded-[26px] border border-black/6 bg-white/80 p-4 shadow-[var(--shadow-soft)]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)]">
                <Sparkles size={16} />
                Resultado hermoso
              </div>
              <p className="mt-2 text-xs leading-5 text-[color:rgba(var(--color-text-rgb),0.64)]">
                Pelaje suave y bien trabajado.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={siteConfig.hero.primaryCta.href}
              className="btn-primary focus-ring justify-center"
            >
              <CalendarDays size={18} />
              {siteConfig.hero.primaryCta.label}
            </a>
            <a
              href={siteConfig.hero.secondaryCta.href}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary focus-ring justify-center"
            >
              <MessageCircle size={18} />
              {siteConfig.hero.secondaryCta.label}
            </a>
          </div>

          <div className="mt-8 flex flex-col gap-2 text-sm text-[color:rgba(var(--color-text-rgb),0.66)]">
            {siteConfig.hero.subtitleLines.map((line) => (
              <span key={line} className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
                {line}
              </span>
            ))}
          </div>
        </div>

        <div className="relative animate-rise [animation-delay:120ms]">
          <div className="absolute -right-8 -top-10 h-44 w-44 rounded-full bg-[color:rgba(242,193,160,0.42)] blur-3xl" />
          <div className="absolute -left-10 bottom-10 h-44 w-44 rounded-full bg-[color:rgba(46,125,107,0.18)] blur-3xl" />

          <div className="relative overflow-hidden rounded-[var(--radius-2xl)] border border-black/6 bg-white/70 p-3 shadow-[var(--shadow-lift)]">
            <div className="relative h-[420px] overflow-hidden rounded-[var(--radius-xl)] bg-white sm:h-[560px]">
              <Image
                src={siteConfig.hero.image.src}
                alt={siteConfig.hero.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:rgba(var(--color-text-rgb),0.55)] via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="glass-panel max-w-sm bg-white/18">
                  <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accent)]">
                    Grooming premium
                  </p>
                  <p className="mt-3 text-2xl font-semibold text-white">
                    Cuidado que se nota.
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

import Image from "next/image";
import { CalendarDays, Coffee, MapPin, MessageCircle } from "lucide-react";

import { siteConfig } from "@/config/site";

export function HeroSection() {
  return (
    <section id="inicio" className="hero-shell">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.06fr_0.94fr] lg:px-8 lg:py-20">
        <div className="flex flex-col justify-center animate-rise">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-black/8 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-[color:rgba(21,21,21,0.72)] shadow-[0_18px_50px_rgba(21,21,21,0.06)]">
            <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
            {siteConfig.categoryLabel}
          </p>

          <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[0.95] text-[var(--color-text)] sm:text-6xl lg:text-7xl">
            {siteConfig.hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-[color:rgba(21,21,21,0.72)]">
            Cortes precisos, barba definida y una experiencia premium sin apuro. Prepara tu solicitud en el formulario y confirma rapido por WhatsApp.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[22px] border border-black/6 bg-white/70 p-4 shadow-[0_18px_55px_rgba(21,21,21,0.06)]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)]">
                <Coffee size={16} />
                Cafe gratis
              </div>
              <p className="mt-2 text-xs leading-5 text-[color:rgba(21,21,21,0.62)]">
                Un detalle simple que se nota.
              </p>
            </div>
            <div className="rounded-[22px] border border-black/6 bg-white/70 p-4 shadow-[0_18px_55px_rgba(21,21,21,0.06)]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)]">
                <CalendarDays size={16} />
                Reservas rapidas
              </div>
              <p className="mt-2 text-xs leading-5 text-[color:rgba(21,21,21,0.62)]">
                Elige servicio, fecha y hora.
              </p>
            </div>
            <div className="rounded-[22px] border border-black/6 bg-white/70 p-4 shadow-[0_18px_55px_rgba(21,21,21,0.06)]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)]">
                <MapPin size={16} />
                Ubicacion clara
              </div>
              <p className="mt-2 text-xs leading-5 text-[color:rgba(21,21,21,0.62)]">
                Direccion y horarios siempre visibles.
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

          <div className="mt-8 flex flex-col gap-2 text-sm text-[color:rgba(21,21,21,0.64)]">
            {siteConfig.hero.subtitleLines.map((line) => (
              <span key={line} className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-secondary)]" />
                {line}
              </span>
            ))}
          </div>
        </div>

        <div className="relative animate-rise [animation-delay:120ms]">
          <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-[color:rgba(233,217,166,0.7)] blur-3xl" />
          <div className="absolute -left-6 bottom-10 h-40 w-40 rounded-full bg-[color:rgba(47,107,78,0.22)] blur-3xl" />

          <div className="relative overflow-hidden rounded-[var(--radius-2xl)] border border-black/6 bg-[var(--color-primary)] p-3 shadow-[var(--shadow-lift)]">
            <div className="relative h-[420px] overflow-hidden rounded-[var(--radius-xl)] bg-[color:rgba(21,21,21,0.04)] sm:h-[560px]">
              <Image
                src={siteConfig.hero.image.src}
                alt={siteConfig.hero.image.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="glass-panel max-w-sm">
                  <p className="text-xs uppercase tracking-[0.26em] text-[var(--color-accent)]">
                    Experiencia premium
                  </p>
                  <p className="mt-3 text-2xl font-semibold text-white">
                    Estilo urbano, detalle impecable.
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

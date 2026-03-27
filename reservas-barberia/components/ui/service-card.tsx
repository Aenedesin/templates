import Image from "next/image";
import { CalendarDays, Clock3 } from "lucide-react";

import type { Service } from "@/types/site";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group overflow-hidden rounded-[var(--radius-xl)] border border-black/6 bg-white/85 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(30,75,55,0.16)]">
      <div className="relative h-56 overflow-hidden bg-[color:rgba(21,21,21,0.04)]">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-secondary)] to-transparent opacity-80" />
        {service.featured ? (
          <span className="absolute left-4 top-4 rounded-full border border-black/10 bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text)] shadow-[0_18px_45px_rgba(21,21,21,0.12)]">
            Recomendado
          </span>
        ) : null}
      </div>

      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-[var(--color-text)]">
              {service.name}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[color:rgba(21,21,21,0.7)]">
              {service.description}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-[color:rgba(30,75,55,0.16)] bg-[color:rgba(30,75,55,0.07)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)]">
            {service.price}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm text-[color:rgba(21,21,21,0.62)]">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/6 bg-white/70 px-3 py-2">
            <Clock3 size={16} />
            {service.duration}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-black/6 bg-white/70 px-3 py-2">
            <CalendarDays size={16} />
            Reserva en segundos
          </span>
        </div>

        <a
          href="#reservas"
          className="btn-primary focus-ring w-full justify-center text-sm"
        >
          Reservar este servicio
        </a>
      </div>
    </article>
  );
}

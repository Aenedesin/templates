import Image from "next/image";
import { Clock3 } from "lucide-react";

import type { Service } from "@/types/site";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group overflow-hidden rounded-[var(--radius-xl)] border border-black/6 bg-white/88 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <div className="relative h-56 overflow-hidden bg-white">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--color-secondary)] via-[var(--color-accent)] to-transparent opacity-90" />
        {service.featured ? (
          <span className="absolute left-4 top-4 rounded-full border border-black/10 bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-text)] shadow-[0_16px_45px_rgba(var(--color-text-rgb),0.14)]">
            Favorito
          </span>
        ) : null}
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-[var(--color-text)]">
              {service.name}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[color:rgba(var(--color-text-rgb),0.72)]">
              {service.description}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-[color:rgba(var(--color-primary-rgb),0.18)] bg-[color:rgba(var(--color-primary-rgb),0.08)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)]">
            {service.price}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-[color:rgba(var(--color-text-rgb),0.62)]">
            <Clock3 size={16} />
            <span>{service.duration}</span>
          </div>
          <a href="#reservas" className="btn-primary focus-ring px-5 py-2 text-sm">
            Reservar
          </a>
        </div>
      </div>
    </article>
  );
}

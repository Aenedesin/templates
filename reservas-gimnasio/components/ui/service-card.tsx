import Image from "next/image";
import { Clock3 } from "lucide-react";

import type { Service } from "@/types/site";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group overflow-hidden rounded-[var(--radius-xl)] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_34px_110px_rgba(0,0,0,0.55)]">
      <div className="relative h-56 overflow-hidden bg-white/4">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--color-accent)] via-white/20 to-transparent opacity-80" />
        {service.featured ? (
          <span className="absolute left-4 top-4 rounded-full border border-black/20 bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-black shadow-[0_18px_55px_rgba(0,0,0,0.45)]">
            Clase top
          </span>
        ) : null}
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-white">{service.name}</h3>
            <p className="mt-2 text-sm leading-7 text-white/78">{service.description}</p>
          </div>
          <span className="shrink-0 rounded-full border border-white/12 bg-black/35 px-4 py-2 text-sm font-semibold text-white">
            {service.price}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-white/65">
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

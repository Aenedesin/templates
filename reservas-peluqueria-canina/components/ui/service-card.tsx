import Image from "next/image";
import { Clock3 } from "lucide-react";

import type { Service } from "@/types/site";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-black/6 bg-white shadow-[0_20px_60px_rgba(21,21,21,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(30,75,55,0.14)]">
      <div className="relative h-56 overflow-hidden bg-[color:rgba(21,21,21,0.04)]">
        <Image
          src={service.image}
          alt={service.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
        {service.featured ? (
          <span className="absolute left-4 top-4 rounded-full bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text)]">
            Destacado
          </span>
        ) : null}
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-[var(--color-text)]">
              {service.name}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[color:rgba(21,21,21,0.68)]">
              {service.description}
            </p>
          </div>
          <span className="rounded-full bg-[color:rgba(30,75,55,0.08)] px-4 py-2 text-sm font-semibold text-[var(--color-primary)]">
            {service.price}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-[color:rgba(21,21,21,0.6)]">
            <Clock3 size={16} />
            <span>{service.duration}</span>
          </div>
          <a href="#reservas" className="btn-secondary px-5 py-2 text-sm">
            Reservar
          </a>
        </div>
      </div>
    </article>
  );
}

import {
  BadgeCheck,
  CalendarDays,
  Clock3,
  Coffee,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import type { ElementType } from "react";

import { benefits, type Benefit } from "@/config/benefits";
import { SectionHeading } from "@/components/ui/section-heading";

const iconMap: Record<Benefit["icon"], ElementType> = {
  coffee: Coffee,
  clock: Clock3,
  "badge-check": BadgeCheck,
  calendar: CalendarDays,
  sparkles: Sparkles,
  whatsapp: MessageCircle,
};

export function BenefitsSection() {
  return (
    <section className="section-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Beneficios"
          title="Todo lo que esperas de una barberia premium, sin complicarte."
          description="Un flujo claro para reservar, un estandar alto en cada servicio y un trato cercano que se siente profesional."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = iconMap[benefit.icon];

            return (
              <article
                key={benefit.id}
                className="rounded-[30px] border border-black/6 bg-white p-7 shadow-[0_18px_55px_rgba(21,21,21,0.06)] transition duration-300 hover:-translate-y-1"
              >
                <span className="inline-flex rounded-2xl bg-[color:rgba(30,75,55,0.08)] p-3 text-[var(--color-primary)]">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-2xl font-semibold">{benefit.title}</h3>
                <p className="mt-3 text-base leading-8 text-[color:rgba(21,21,21,0.68)]">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

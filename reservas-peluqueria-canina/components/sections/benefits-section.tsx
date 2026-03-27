import { CalendarDays, Heart, ShieldCheck, Sparkles } from "lucide-react";
import type { ElementType } from "react";

import { benefits } from "@/config/benefits";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Benefit } from "@/types/site";

const iconMap: Record<Benefit["icon"], ElementType> = {
  calendar: CalendarDays,
  heart: Heart,
  sparkles: Sparkles,
  shield: ShieldCheck,
};

export function BenefitsSection() {
  return (
    <section className="section-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Beneficios"
          title="Premium, rapido y facil de usar."
          description="Cuatro razones que aumentan confianza y reducen friccion antes de reservar."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = iconMap[benefit.icon];
            return (
              <article
                key={benefit.id}
                className="rounded-[var(--radius-xl)] border border-black/6 bg-white/88 p-7 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
              >
                <span className="inline-flex rounded-2xl border border-black/6 bg-[color:rgba(var(--color-primary-rgb),0.08)] p-3 text-[var(--color-primary)]">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[color:rgba(var(--color-text-rgb),0.72)]">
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

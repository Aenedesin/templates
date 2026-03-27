import { CalendarDays, Dumbbell, Timer, Users } from "lucide-react";
import type { ElementType } from "react";

import { benefits } from "@/config/benefits";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Benefit } from "@/types/site";

const iconMap: Record<Benefit["icon"], ElementType> = {
  calendar: CalendarDays,
  dumbbell: Dumbbell,
  timer: Timer,
  users: Users,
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
                className="rounded-[var(--radius-xl)] border border-white/12 bg-black/25 p-7 shadow-[0_18px_70px_rgba(0,0,0,0.45)] backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-black/35"
              >
                <span className="inline-flex rounded-2xl border border-white/10 bg-black/35 p-3 text-[var(--color-accent)]">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/75">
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

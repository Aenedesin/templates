import { plans } from "@/config/plans";
import { SectionHeading } from "@/components/ui/section-heading";

export function PlansSection() {
  return (
    <section id="planes" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Planes"
        title="Elige un plan y entrena sin excusas."
        description="Opciones simples para probar, crear habito o entrenar 1:1 con seguimiento."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className={`rounded-[30px] border border-white/10 bg-white/6 p-7 shadow-[0_18px_55px_rgba(0,0,0,0.35)] ${
              plan.featured ? "ring-1 ring-[var(--color-accent)]" : ""
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
              {plan.name}
            </p>
            <p className="mt-4 text-3xl font-semibold text-white">
              {plan.price}
            </p>
            <p className="mt-3 text-sm leading-7 text-white/70">
              {plan.description}
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/78">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a href="#reservas" className="btn-primary mt-8 w-full justify-center">
              Reservar clase
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

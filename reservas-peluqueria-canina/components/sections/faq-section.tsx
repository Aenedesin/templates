import { faq } from "@/config/faq";
import { SectionHeading } from "@/components/ui/section-heading";

export function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="FAQ"
        title="Preguntas frecuentes"
        description="Respuestas cortas para reservar con confianza."
        align="center"
      />

      <div className="mx-auto mt-12 max-w-3xl space-y-4">
        {faq.map((item) => (
          <details
            key={item.id}
            className="group rounded-[26px] border border-black/6 bg-white p-6 shadow-[0_18px_55px_rgba(31,42,46,0.08)]"
          >
            <summary className="cursor-pointer list-none text-base font-semibold text-[var(--color-text)]">
              {item.question}
            </summary>
            <p className="mt-3 text-sm leading-7 text-[color:rgba(31,42,46,0.7)]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

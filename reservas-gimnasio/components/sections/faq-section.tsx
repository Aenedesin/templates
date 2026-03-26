import { faq } from "@/config/faq";
import { SectionHeading } from "@/components/ui/section-heading";

export function FaqSection() {
  return (
    <section id="faq" className="section-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Preguntas frecuentes"
          description="Respuestas claras para reducir dudas antes de reservar."
          align="center"
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faq.map((item) => (
            <details
              key={item.id}
              className="group rounded-[26px] border border-white/10 bg-white/6 p-6 shadow-[0_18px_55px_rgba(0,0,0,0.35)]"
            >
              <summary className="cursor-pointer list-none text-base font-semibold text-white">
                {item.question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-white/75">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

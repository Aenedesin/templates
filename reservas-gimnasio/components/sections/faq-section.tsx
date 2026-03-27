import { faq } from "@/config/faq";
import { SectionHeading } from "@/components/ui/section-heading";
import { ChevronDown } from "lucide-react";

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

        <div className="mx-auto mt-12 grid max-w-3xl gap-4">
          {faq.map((item) => (
            <details
              key={item.id}
              className="group rounded-[var(--radius-xl)] border border-white/12 bg-black/25 p-6 shadow-[0_18px_70px_rgba(0,0,0,0.45)] backdrop-blur"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="text-base font-semibold text-white">
                  {item.question}
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/12 bg-white/6 text-white transition group-open:rotate-180">
                  <ChevronDown size={18} />
                </span>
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

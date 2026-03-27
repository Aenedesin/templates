import { ChevronDown } from "lucide-react";

import { faq } from "@/config/faq";
import { SectionHeading } from "@/components/ui/section-heading";

export function FaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="FAQ"
        title="Respuestas rapidas antes de reservar."
        description="Aclara dudas comunes y confirma por WhatsApp."
        align="center"
      />

      <div className="mx-auto mt-12 grid max-w-3xl gap-4">
        {faq.map((item) => (
          <details
            key={item.id}
            className="group rounded-[var(--radius-xl)] border border-black/6 bg-white/85 p-6 shadow-[0_18px_55px_rgba(21,21,21,0.06)]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <span className="text-base font-semibold text-[var(--color-text)]">
                {item.question}
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-black/6 bg-white/70 text-[var(--color-primary)] transition group-open:rotate-180">
                <ChevronDown size={18} />
              </span>
            </summary>
            <p className="mt-4 text-sm leading-7 text-[color:rgba(21,21,21,0.72)]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}


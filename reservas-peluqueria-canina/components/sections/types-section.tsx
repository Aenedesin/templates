import { attentionTypes } from "@/config/attention_types";
import { SectionHeading } from "@/components/ui/section-heading";

export function TypesSection() {
  return (
    <section id="tipos" className="section-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Tipos de atencion"
          title="Servicios segun tamaño y temperamento."
          description="Segmentacion simple para que el dueño sienta confianza antes de reservar."
          align="center"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {attentionTypes.map((item) => (
            <article
              key={item.id}
              className="rounded-[30px] border border-black/6 bg-white p-7 shadow-[0_18px_55px_rgba(31,42,46,0.08)]"
            >
              <h3 className="text-xl font-semibold text-[var(--color-text)]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[color:rgba(31,42,46,0.7)]">
                {item.description}
              </p>
              <a href="#reservas" className="btn-secondary mt-6 justify-center">
                Reservar
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

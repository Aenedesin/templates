import Image from "next/image";
import { Quote, Star } from "lucide-react";

import { testimonials } from "@/config/testimonials";
import { SectionHeading } from "@/components/ui/section-heading";

export function TestimonialsSection() {
  return (
    <section className="section-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonios"
          title="Confianza real antes de reservar."
          description="Comentarios breves y creibles, listos para editar por cliente."
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="group relative overflow-hidden rounded-[var(--radius-xl)] border border-black/6 bg-white/88 p-7 shadow-[var(--shadow-soft)]"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[color:rgba(242,193,160,0.35)] blur-3xl transition duration-500 group-hover:opacity-80" />
              <div className="flex items-center justify-between gap-4">
                <div className="flex gap-1 text-[var(--color-accent)]">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star
                      key={`${testimonial.id}-${index}`}
                      size={16}
                      fill="currentColor"
                    />
                  ))}
                </div>
                {testimonial.avatar ? (
                  <span className="relative h-10 w-10 overflow-hidden rounded-full border border-black/10 bg-white">
                    <Image
                      src={testimonial.avatar}
                      alt={`Avatar de ${testimonial.name}`}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </span>
                ) : null}
              </div>

              <div className="mt-5 flex items-start gap-3">
                <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-black/6 bg-[color:rgba(var(--color-primary-rgb),0.08)] text-[var(--color-primary)]">
                  <Quote size={18} />
                </span>
                <p className="text-base leading-8 text-[color:rgba(var(--color-text-rgb),0.76)]">
                  &ldquo;{testimonial.comment}&rdquo;
                </p>
              </div>
              <div className="mt-6">
                <p className="text-lg font-semibold">{testimonial.name}</p>
                <p className="text-sm text-[color:rgba(21,21,21,0.56)]">
                  Cliente
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

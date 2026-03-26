import Image from "next/image";
import { Star } from "lucide-react";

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
              className="rounded-[30px] border border-black/6 bg-white p-7 shadow-[0_18px_55px_rgba(21,21,21,0.06)]"
            >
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

              <p className="mt-5 text-base leading-8 text-[color:rgba(21,21,21,0.74)]">
                &ldquo;{testimonial.comment}&rdquo;
              </p>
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

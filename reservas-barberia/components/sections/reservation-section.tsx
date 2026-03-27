import { SectionHeading } from "@/components/ui/section-heading";
import { ReservationForm } from "@/components/reservation-form";

export function ReservationSection() {
  return (
    <section id="reservas" className="section-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="space-y-8">
            <SectionHeading
              eyebrow="Reservas"
              title="Prepara tu solicitud en menos de un minuto."
              description="Elige tu servicio, selecciona fecha y hora, y confirma por WhatsApp."
            />

            <div className="rounded-[30px] border border-black/6 bg-[var(--color-primary)] p-7 text-white shadow-[0_22px_70px_rgba(30,75,55,0.2)]">
              <p className="text-sm uppercase tracking-[0.28em] text-[var(--color-accent)]">
                Confirmacion rapida
              </p>
              <p className="mt-5 text-base leading-8 text-white/82">
                Te respondemos para confirmar disponibilidad y dejar tu hora lista. Si tienes dudas, escribe por WhatsApp y te orientamos.
              </p>
            </div>
          </div>

          <ReservationForm />
        </div>
      </div>
    </section>
  );
}

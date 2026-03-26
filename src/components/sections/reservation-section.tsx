import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { ReservationForm } from "@/components/reservation-form";

export function ReservationSection() {
  return (
    <section id="reservas" className="section-surface">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="space-y-8">
            <SectionHeading
              eyebrow={siteConfig.reservation.title}
              title="Prepara tu solicitud en menos de un minuto."
              description={siteConfig.reservation.subtitle}
            />

            <div className="rounded-[30px] border border-black/6 bg-[var(--color-primary)] p-7 text-white shadow-[0_22px_70px_rgba(30,75,55,0.2)]">
              <p className="text-sm uppercase tracking-[0.28em] text-[var(--color-accent)]">
                Importante
              </p>
              <p className="mt-5 text-base leading-8 text-white/82">
                Este formulario es solo frontend: valida tus datos, simula el envio y prepara un resumen para WhatsApp.
                Mas adelante se conecta a una agenda real.
              </p>
            </div>
          </div>

          <ReservationForm />
        </div>
      </div>
    </section>
  );
}

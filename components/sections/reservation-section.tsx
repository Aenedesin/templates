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
              description="Solo frontend por ahora: validamos, simulamos envio y dejamos un mensaje listo para WhatsApp."
            />

            <div className="rounded-[30px] border border-black/6 bg-[var(--color-primary)] p-7 text-white shadow-[0_22px_70px_rgba(30,75,55,0.2)]">
              <p className="text-sm uppercase tracking-[0.28em] text-[var(--color-accent)]">
                Sin backend
              </p>
              <p className="mt-5 text-base leading-8 text-white/82">
                Este template esta listo para conectar una agenda real despues. Por ahora, el objetivo es vender confianza y convertir desde el celular.
              </p>
            </div>
          </div>

          <ReservationForm />
        </div>
      </div>
    </section>
  );
}

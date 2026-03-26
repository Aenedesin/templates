import { Clock3, Mail, MapPin, MessageCircle } from "lucide-react";
import type { ElementType } from "react";

import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactSection() {
  return (
    <section id="contacto" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contacto"
            title="Todo lo que necesitas para agendar tu clase."
            description="Datos comerciales editables. Ideal para confirmar por WhatsApp mientras se integra agenda real."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <ContactCard icon={Clock3} label="Horario" value={siteConfig.hoursLabel} />
            <ContactCard icon={MapPin} label="Direccion" value={siteConfig.addressLabel} />
            <ContactCard
              icon={Mail}
              label="Email"
              value={siteConfig.email}
              href={`mailto:${siteConfig.email}`}
            />
            <ContactCard
              icon={MessageCircle}
              label="WhatsApp"
              value="Abrir chat"
              href={siteConfig.whatsappCta.href}
            />
          </div>
        </div>

        <div className="rounded-[34px] border border-white/10 bg-white/6 p-10 text-white shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-accent)]">
            {siteConfig.logo.wordmarkTop}
          </p>
          <h3 className="mt-5 font-display text-4xl">{siteConfig.logo.wordmarkBottom}</h3>
          <p className="mt-4 text-base leading-8 text-white/78">
            Reserva desde el celular y llega a entrenar con todo listo. Clases y planes editables para vender mejor.
          </p>
          <a href="#reservas" className="btn-accent mt-8 justify-center">
            Reservar clase
          </a>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: ElementType;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="rounded-[26px] border border-white/10 bg-white/6 p-6 shadow-[0_16px_45px_rgba(0,0,0,0.35)]">
      <div className="mb-4 inline-flex rounded-2xl bg-white/8 p-3 text-[var(--color-accent)]">
        <Icon size={18} />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/65">
        {label}
      </p>
      <p className="mt-3 text-base leading-7 text-white">{value}</p>
    </div>
  );

  if (!href) return content;

  return (
    <a href={href} target="_blank" rel="noreferrer" className="block">
      {content}
    </a>
  );
}

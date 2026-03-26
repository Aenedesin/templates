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
            title="Todo lo que necesitas para reservar."
            description="Datos editables para reutilizar el template con multiples clientes."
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

        <div className="rounded-[34px] border border-black/6 bg-[var(--color-primary)] p-10 text-white shadow-[0_30px_90px_rgba(43,106,90,0.18)]">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-accent)]">
            {siteConfig.logo.wordmarkTop}
          </p>
          <h3 className="mt-5 font-display text-4xl">{siteConfig.logo.wordmarkBottom}</h3>
          <p className="mt-4 text-base leading-8 text-white/78">
            Servicios claros y una reserva simple para dueños. Edita todo desde `config/` sin tocar componentes.
          </p>
          <a href="#reservas" className="btn-accent mt-8 justify-center">
            Reservar hora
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
    <div className="rounded-[26px] border border-black/6 bg-white p-6 shadow-[0_16px_45px_rgba(21,21,21,0.06)]">
      <div className="mb-4 inline-flex rounded-2xl bg-[color:rgba(30,75,55,0.08)] p-3 text-[var(--color-primary)]">
        <Icon size={18} />
      </div>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-secondary)]">
        {label}
      </p>
      <p className="mt-3 text-base leading-7 text-[var(--color-text)]">{value}</p>
    </div>
  );

  if (!href) return content;

  return (
    <a href={href} target="_blank" rel="noreferrer" className="block">
      {content}
    </a>
  );
}

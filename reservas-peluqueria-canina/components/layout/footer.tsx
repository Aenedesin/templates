import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-black/6 bg-[var(--color-background)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 rounded-[var(--radius-2xl)] border border-black/6 bg-white/80 p-7 shadow-[var(--shadow-soft)] sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:rgba(var(--color-primary-rgb),0.85)]">
              {siteConfig.businessName}
            </p>
            <p className="mt-2 font-display text-3xl text-[var(--color-text)]">
              Tu mascota merece un cuidado bonito
            </p>
            <p className="mt-2 text-sm text-[color:rgba(var(--color-text-rgb),0.66)]">
              Reserva y confirma por WhatsApp. Te orientamos segun tamano y tipo de pelaje.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:mt-0 sm:flex-row sm:items-center">
            <a href="#reservas" className="btn-primary focus-ring justify-center">
              Reservar
            </a>
            <a
              href={siteConfig.whatsappCta.href}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary focus-ring justify-center"
            >
              WhatsApp
            </a>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <p className="font-display text-3xl text-[var(--color-primary)]">
              {siteConfig.businessName}
            </p>
            <p className="mt-4 text-sm leading-7 text-[color:rgba(21,21,21,0.66)]">
              {siteConfig.footer.blurb}
            </p>
          </div>

          <div className="grid gap-3 text-sm text-[color:rgba(21,21,21,0.72)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-secondary)]">
              Contacto
            </p>
            <p>{siteConfig.hoursLabel}</p>
            <p>{siteConfig.addressLabel}</p>
            <a
              className="hover:text-[var(--color-primary)]"
              href={`mailto:${siteConfig.email}`}
            >
              {siteConfig.email}
            </a>
            <a
              className="hover:text-[var(--color-primary)]"
              href={siteConfig.whatsappCta.href}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>

          <div className="grid gap-3 text-sm text-[color:rgba(21,21,21,0.72)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-secondary)]">
              Navegacion
            </p>
            {siteConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[var(--color-primary)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-black/6 pt-6 text-xs text-[color:rgba(21,21,21,0.55)] sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.businessName}. Todos los derechos reservados.</p>
          {siteConfig.socials.instagramUrl ? (
            <a
              href={siteConfig.socials.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--color-primary)]"
            >
              Instagram:{" "}
              {siteConfig.socials.instagramHandle ?? siteConfig.businessName}
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}

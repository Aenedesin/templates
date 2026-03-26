import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-black/6 bg-[var(--color-background)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <p className="font-display text-3xl text-white">
              {siteConfig.businessName}
            </p>
            <p className="mt-4 text-sm leading-7 text-white/70">
              {siteConfig.footer.blurb}
            </p>
          </div>

          <div className="grid gap-3 text-sm text-white/72">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
              Contacto
            </p>
            <p>{siteConfig.hoursLabel}</p>
            <p>{siteConfig.addressLabel}</p>
            <a
              className="hover:text-white"
              href={`mailto:${siteConfig.email}`}
            >
              {siteConfig.email}
            </a>
            <a
              className="hover:text-white"
              href={siteConfig.whatsappCta.href}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>

          <div className="grid gap-3 text-sm text-white/72">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
              Navegacion
            </p>
            {siteConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.businessName}. Todos los derechos reservados.</p>
          {siteConfig.socials.instagramUrl ? (
            <a
              href={siteConfig.socials.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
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

import type { NavItem, SiteConfig, WhatsAppConfig } from "@/types/site";

const navItems: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Clases", href: "#servicios" },
  { label: "Planes", href: "#planes" },
  { label: "Reservas", href: "#reservas" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export const whatsappConfig: WhatsAppConfig = {
  number: "56911111111",
  defaultMessage: "Hola, quiero reservar una clase en ActiveFit Studio.",
};

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappConfig.number}?text=${encodeURIComponent(message)}`;
}

export const siteConfig: SiteConfig = {
  businessName: "ActiveFit Studio",
  categoryLabel: "Entrenamiento y bienestar",
  logo: {
    wordmarkTop: "ActiveFit",
    wordmarkBottom: "Studio",
  },
  topBannerLeft: "Reserva online 24/7",
  topBannerRight: "Lun a Dom 06:00 - 22:00",
  hoursLabel: "Lunes a domingo 06:00 - 22:00",
  addressLabel: "Av. Energia 101, Zona Urbana",
  email: "hola@activefitstudio.com",
  socials: {
    instagramHandle: "@activefitstudio",
    instagramUrl: "https://instagram.com/activefitstudio",
  },
  navItems,
  whatsappCta: {
    label: "WhatsApp",
    href: getWhatsAppUrl(whatsappConfig.defaultMessage),
  },
  hero: {
    title: "Entrena a tu ritmo, reserva tu proxima clase en segundos.",
    subtitleLines: [
      "Reserva online 24/7 desde el celular",
      "Clases y sesiones organizadas",
      "Entrenadores especializados",
    ],
    image: {
      src: "/images/hero.jpg",
      alt: "Gimnasio moderno y urbano con luz cinematica",
    },
    primaryCta: { label: "Reservar clase", href: "#reservas" },
    secondaryCta: {
      label: "Ver planes",
      href: "#planes",
    },
  },
  about: {
    title: "Un estudio urbano enfocado en resultados.",
    description:
      "Entrenamiento inteligente, espacios limpios y una experiencia ordenada. Eliges tu clase, reservas en segundos y llegas a entrenar sin friccion.",
  },
  finalCta: {
    title: "Tu proxima sesion empieza hoy.",
    subtitle:
      "Reserva tu clase o agenda una evaluacion. Si prefieres, escribenos por WhatsApp y te orientamos segun tu nivel.",
    primaryCta: { label: "Reservar ahora", href: "#reservas" },
    secondaryCta: {
      label: "WhatsApp",
      href: getWhatsAppUrl(whatsappConfig.defaultMessage),
    },
  },
  footer: {
    blurb:
      "Gimnasio urbano moderno. Clases, sesiones y planes editables. Template listo para conversion y despliegue en Vercel.",
  },
};

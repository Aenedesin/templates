import type { NavItem, SiteConfig, WhatsAppConfig } from "@/types/site";

const navItems: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Tipos de atencion", href: "#tipos" },
  { label: "Reservas", href: "#reservas" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export const whatsappConfig: WhatsAppConfig = {
  number: "56922222222",
  defaultMessage: "Hola, quiero reservar una hora de grooming en Patitas Spa.",
};

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappConfig.number}?text=${encodeURIComponent(message)}`;
}

export const siteConfig: SiteConfig = {
  businessName: "Patitas Spa",
  categoryLabel: "Peluqueria canina y cuidado",
  logo: {
    wordmarkTop: "Patitas",
    wordmarkBottom: "Spa",
  },
  topBannerLeft: "Reserva rapida online",
  topBannerRight: "Lun a Sab 10:00 - 19:30",
  hoursLabel: "Lunes a sabado 10:00 - 19:30",
  addressLabel: "Calle Amor 24, Barrio Central",
  email: "hola@patitasspa.com",
  socials: {
    instagramHandle: "@patitasspa",
    instagramUrl: "https://instagram.com/patitasspa",
  },
  navItems,
  whatsappCta: {
    label: "WhatsApp",
    href: getWhatsAppUrl(whatsappConfig.defaultMessage),
  },
  hero: {
    title: "Reserva el cuidado y estilo ideal para tu mascota.",
    subtitleLines: [
      "Reserva rapida online",
      "Atencion por tamano y tipo de pelaje",
      "Cuidado con carino y experiencia",
    ],
    image: {
      src: "/images/hero.jpg",
      alt: "Peluqueria canina moderna y limpia",
    },
    primaryCta: { label: "Reservar hora", href: "#reservas" },
    secondaryCta: { label: "Ver servicios", href: "#servicios" },
  },
  about: {
    title: "Cercanos, profesionales y muy cuidadosos.",
    description:
      "Trabajamos con paciencia y tecnica para que tu mascota se sienta segura. Estilo prolijo, higiene y un proceso claro desde la reserva.",
  },
  finalCta: {
    title: "Tu mascota merece un servicio con calma y carino.",
    subtitle:
      "Prepara la solicitud de reserva o escribenos por WhatsApp. Te orientamos segun tamano, pelaje y servicio ideal.",
    primaryCta: { label: "Reservar ahora", href: "#reservas" },
    secondaryCta: {
      label: "WhatsApp",
      href: getWhatsAppUrl(whatsappConfig.defaultMessage),
    },
  },
  footer: {
    blurb:
      "Grooming moderno, limpio y confiable. Cuidado profesional para que tu mascota se sienta comoda y se vea preciosa.",
  },
};


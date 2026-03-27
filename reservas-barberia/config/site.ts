import type { NavItem, SiteConfig, WhatsAppConfig } from "@/types/site";

const navItems: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Reservas", href: "#reservas" },
  { label: "Galeria", href: "#galeria" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" },
];

export const whatsappConfig: WhatsAppConfig = {
  number: "56912345678",
  defaultMessage: "Hola, quiero reservar una hora en Urban Barber Club.",
};

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappConfig.number}?text=${encodeURIComponent(message)}`;
}

export const siteConfig: SiteConfig = {
  businessName: "Urban Barber Club",
  categoryLabel: "Belleza, cosmetica y cuidado personal",
  logo: {
    wordmarkTop: "Urban",
    wordmarkBottom: "Barber Club",
  },
  hoursLabel: "Lunes a domingo 11:00 - 21:00",
  addressLabel: "Direccion editable 123, Ciudad",
  email: "contacto@urbanbarberclub.com",
  socials: {
    instagramHandle: "@urbanbarberclub",
    instagramUrl: "https://instagram.com/urbanbarberclub",
  },
  navItems,
  hero: {
    title: "Reserva tu hora en Urban Barber Club",
    subtitleLines: [
      "Belleza, cosmetica y cuidado personal",
      "Cafe gratis",
      "Lunes a domingo 11:00 - 21:00",
    ],
    image: {
      src: "/images/hero.jpg",
      alt: "Urban Barber Club, barberia premium",
    },
    primaryCta: { label: "Reservar", href: "#reservas" },
    secondaryCta: { label: "WhatsApp", href: getWhatsAppUrl(whatsappConfig.defaultMessage) },
  },
  about: {
    title: "Sobre nosotros",
    description:
      "Somos una barberia premium enfocada en detalle, puntualidad y una experiencia limpia. Cortes precisos, barba bien definida y un ambiente moderno donde vienes a verte mejor sin perder tiempo.",
  },
  finalCta: {
    title: "Listo para verte impecable?",
    subtitle:
      "Prepara tu solicitud en el formulario o escribenos por WhatsApp. Te respondemos rapido para confirmar tu hora.",
    primaryCta: { label: "Ir a reservas", href: "#reservas" },
    secondaryCta: { label: "Hablar por WhatsApp", href: getWhatsAppUrl(whatsappConfig.defaultMessage) },
  },
  footer: {
    blurb:
      "Barberia premium, moderna y masculina. Reserva facil, servicio profesional y un trato cercano.",
  },
};

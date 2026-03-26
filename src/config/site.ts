import type { NavItem, SiteConfig, WhatsAppConfig } from "@/types/site";

const navItems: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Reservas", href: "#reservas" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
];

export const whatsappConfig: WhatsAppConfig = {
  number: "56912345678",
  defaultMessage: "Hola, quiero reservar una hora en America Barber Club.",
};

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${whatsappConfig.number}?text=${encodeURIComponent(message)}`;
}

export function getDefaultWhatsAppUrl() {
  return getWhatsAppUrl(whatsappConfig.defaultMessage);
}

export const siteConfig: SiteConfig = {
  businessName: "America Barber Club",
  category: "Belleza, cosmetica y cuidado personal",
  logo: {
    wordmarkTop: "America",
    wordmarkBottom: "Barber Club",
  },
  navItems,
  badges: [
    "✂️ CUENTA PRINCIPAL ✂️",
    "🎫 CAFE GRATIS ☕️",
    "⏰ Lunes a Lunes 11hrs - 21hrs",
    "📅 Reservas",
    "👇🏻📲 Hablamos por WhatsApp",
  ],
  hoursLabel: "Lunes a Lunes 11:00 - 21:00",
  addressLabel: "Av. Principal 245, Santiago Centro",
  email: "reservas@americabarberclub.cl",
  socials: {
    instagramHandle: "@americabarberclub",
    instagramUrl: "https://instagram.com/americabarberclub",
  },
  hero: {
    title: "Barberia premium para hombres que cuidan su presencia.",
    subtitle:
      "Reserva facil desde el celular, servicio profesional y un ambiente moderno. Corte, barba y detalle fino con una experiencia que se nota.",
    primaryCta: { label: "Reservar ahora", href: "#reservas" },
    secondaryCta: { label: "Hablar por WhatsApp", href: getDefaultWhatsAppUrl() },
    image: {
      src: "/images/hero-barber.svg",
      alt: "America Barber Club, barberia premium y moderna",
    },
  },
  about: {
    title: "Sobre America Barber Club",
    description:
      "Atencion personalizada, barberos profesionales y un espacio comodo para desconectarte. De lunes a lunes, con cafe gratis y una ejecucion consistente en cada visita.",
    bullets: [
      "Atencion personalizada y asesoría real según tu estilo.",
      "Ambiente premium, limpio y comodo.",
      "Profesionales con tecnica y detalle.",
      "Cafe gratis en cada visita.",
      "Horario extendido todos los dias.",
    ],
    image: {
      src: "/images/about-barber.svg",
      alt: "Interior premium de barberia con ambiente elegante",
    },
  },
  finalCta: {
    title: "Tu proxima reserva empieza con un click.",
    subtitle:
      "Elige tu servicio, completa el formulario y deja lista tu solicitud. Si prefieres, te atendemos directo por WhatsApp.",
    primaryCta: { label: "Ir a reservas", href: "#reservas" },
    secondaryCta: { label: "WhatsApp", href: getDefaultWhatsAppUrl() },
  },
  reservation: {
    title: "Reservas",
    subtitle:
      "Completa tus datos. Por ahora es una solicitud simulada: al enviar, preparamos un resumen y puedes enviarlo por WhatsApp.",
    barbers: [
      { id: "cualquier", name: "Cualquier barbero" },
      { id: "andres", name: "Andres" },
      { id: "matias", name: "Matias" },
    ],
  },
  footer: {
    blurb:
      "Barberia premium, elegante y moderna. Reserva facil, servicio profesional y un trato cercano.",
  },
};

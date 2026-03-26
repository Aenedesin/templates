export type Benefit = {
  id: string;
  title: string;
  description: string;
  icon:
    | "coffee"
    | "clock"
    | "badge-check"
    | "calendar"
    | "sparkles"
    | "whatsapp";
};

export const benefits: Benefit[] = [
  {
    id: "cafe-gratis",
    title: "Cafe gratis",
    description:
      "Un detalle simple que cambia la experiencia: cafe de cortesia en cada visita.",
    icon: "coffee",
  },
  {
    id: "horario",
    title: "Horario extendido",
    description:
      "Atendemos de lunes a lunes para que puedas reservar cuando realmente te acomoda.",
    icon: "clock",
  },
  {
    id: "profesional",
    title: "Atencion profesional",
    description:
      "Tecnica, detalle y criterio estetico para que el resultado se vea bien desde todos los angulos.",
    icon: "badge-check",
  },
  {
    id: "rapido",
    title: "Reservas rapidas",
    description:
      "Formulario claro y pensado para movil, sin pasos innecesarios ni friccion.",
    icon: "calendar",
  },
  {
    id: "premium",
    title: "Ambiente premium",
    description:
      "Un espacio limpio, moderno y comodo donde se nota el estandar desde que entras.",
    icon: "sparkles",
  },
  {
    id: "whatsapp",
    title: "WhatsApp directo",
    description:
      "Si prefieres coordinar por mensaje, puedes escribirnos y resolverlo en un minuto.",
    icon: "whatsapp",
  },
];

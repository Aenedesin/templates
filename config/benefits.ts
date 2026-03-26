import type { Benefit } from "@/types/site";

export const benefits: Benefit[] = [
  {
    id: "cafe",
    title: "Cafe gratis",
    description:
      "Un detalle de cortesia para que tu visita se sienta premium desde el primer minuto.",
    icon: "coffee",
  },
  {
    id: "premium",
    title: "Atencion premium",
    description:
      "Tecnica, criterio y terminaciones limpias. El estandar se nota en el resultado.",
    icon: "sparkles",
  },
  {
    id: "rapida",
    title: "Reserva rapida",
    description:
      "Formulario simple, pensado para celular y con un resumen listo para WhatsApp.",
    icon: "calendar",
  },
  {
    id: "expertos",
    title: "Profesionales expertos",
    description:
      "Te asesoramos segun tu estilo, tipo de cabello y forma de rostro.",
    icon: "badge-check",
  },
];

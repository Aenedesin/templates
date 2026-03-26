import type { Service } from "@/types/site";

export const services: Service[] = [
  {
    id: "corte-clasico",
    name: "Corte clasico",
    description:
      "Corte prolijo y versatil con terminacion limpia para una imagen ordenada.",
    duration: "45 min",
    price: "$14.000",
    image: "/images/service-corte-clasico.jpg",
    featured: false,
    active: true,
  },
  {
    id: "fade",
    name: "Fade",
    description:
      "Degradado preciso con transiciones suaves y lineas definidas.",
    duration: "50 min",
    price: "$16.000",
    image: "/images/service-fade.jpg",
    featured: true,
    active: true,
  },
  {
    id: "corte-barba",
    name: "Corte + barba",
    description:
      "Corte personalizado mas perfilado de barba para un look completo.",
    duration: "75 min",
    price: "$24.000",
    image: "/images/service-corte-barba.jpg",
    featured: true,
    active: true,
  },
  {
    id: "barba",
    name: "Barba",
    description:
      "Perfilado, rebaje y contorno para una barba definida y simetrica.",
    duration: "30 min",
    price: "$10.000",
    image: "/images/service-barba.jpg",
    featured: false,
    active: true,
  },
  {
    id: "afeitado",
    name: "Afeitado",
    description:
      "Afeitado clasico con terminacion prolija para una sensacion limpia.",
    duration: "35 min",
    price: "$12.000",
    image: "/images/service-afeitado.jpg",
    featured: false,
    active: true,
  },
  {
    id: "diseno",
    name: "Diseno",
    description:
      "Lineas y detalles personalizados para un look con identidad propia.",
    duration: "20 min",
    price: "$7.000",
    image: "/images/service-diseno.jpg",
    featured: false,
    active: true,
  },
  {
    id: "nino",
    name: "Nino",
    description:
      "Corte comodo y prolijo para los mas chicos, con atencion paciente.",
    duration: "35 min",
    price: "$12.000",
    image: "/images/service-nino.jpg",
    featured: false,
    active: true,
  },
  {
    id: "premium",
    name: "Premium",
    description:
      "Corte con detalle extra, peinado y acabado final para una presencia impecable.",
    duration: "60 min",
    price: "$20.000",
    image: "/images/service-premium.jpg",
    featured: false,
    active: true,
  },
];

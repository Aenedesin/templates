import type { Service } from "@/types/site";

export const services: Service[] = [
  {
    id: "musculacion",
    name: "Musculacion",
    description:
      "Zona de fuerza con equipamiento completo. Programa tu rutina con progresion real.",
    duration: "60 min",
    price: "Incluido",
    image: "/images/service-musculacion.jpg",
    featured: true,
    active: true,
  },
  {
    id: "funcional",
    name: "Entrenamiento funcional",
    description:
      "Trabajo full body para mejorar rendimiento, estabilidad y condicion fisica general.",
    duration: "45 min",
    price: "Clase",
    image: "/images/service-funcional.jpg",
    featured: true,
    active: true,
  },
  {
    id: "spinning",
    name: "Spinning",
    description:
      "Cardio intenso con musica y guia profesional. Energia alta y progreso medible.",
    duration: "45 min",
    price: "Clase",
    image: "/images/service-spinning.jpg",
    featured: false,
    active: true,
  },
  {
    id: "yoga-movilidad",
    name: "Yoga / movilidad",
    description:
      "Recuperacion, flexibilidad y control. Ideal para equilibrar fuerza y postura.",
    duration: "50 min",
    price: "Clase",
    image: "/images/service-yoga.jpg",
    featured: false,
    active: true,
  },
  {
    id: "personal-trainer",
    name: "Personal trainer",
    description:
      "Plan 1:1 con seguimiento. Objetivos claros, tecnica correcta y resultados constantes.",
    duration: "60 min",
    price: "Sesion",
    image: "/images/service-pt.jpg",
    featured: false,
    active: true,
  },
];

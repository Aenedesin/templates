export type Plan = {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "diario",
    name: "Pase diario",
    price: "$7.990",
    description: "Ideal para probar el estudio o entrenar por unica vez.",
    features: ["Acceso por 1 dia", "Musculacion + zonas comunes", "Reserva de clase segun cupo"],
  },
  {
    id: "mensual",
    name: "Plan mensual",
    price: "$29.990",
    description: "Tu base para crear habito y mejorar semana a semana.",
    features: ["Acceso ilimitado", "Reserva de clases", "Evaluacion inicial"],
    featured: true,
  },
  {
    id: "trimestral",
    name: "Plan trimestral",
    price: "$79.990",
    description: "Mejor precio para objetivos serios y continuidad.",
    features: ["Acceso ilimitado", "Reserva prioritaria", "2 evaluaciones de progreso"],
  },
  {
    id: "personalizado",
    name: "Entrenamiento 1:1",
    price: "Desde $14.990",
    description: "Sesiones personalizadas con plan y seguimiento.",
    features: ["Plan individual", "Correccion tecnica", "Seguimiento semanal"],
  },
];

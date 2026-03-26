export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    id: "celular",
    question: "¿Puedo reservar desde el celular?",
    answer:
      "Si. El flujo esta pensado para movil: eliges clase, fecha y hora, validas tus datos y puedes enviar la solicitud por WhatsApp.",
  },
  {
    id: "principiantes",
    question: "¿Hay clases para principiantes?",
    answer:
      "Si. Tenemos opciones por nivel y coaches que te guian para entrenar con tecnica correcta desde el dia uno.",
  },
  {
    id: "reagendar",
    question: "¿Se puede reagendar?",
    answer:
      "Si. Por ahora el sitio prepara la solicitud y el canal de confirmacion es WhatsApp. Luego se puede integrar una agenda real con reprogramacion automatica.",
  },
  {
    id: "evaluacion",
    question: "¿Necesito evaluacion previa?",
    answer:
      "Recomendamos una evaluacion inicial para definir objetivo y punto de partida, pero puedes reservar clase sin evaluacion si lo prefieres.",
  },
];

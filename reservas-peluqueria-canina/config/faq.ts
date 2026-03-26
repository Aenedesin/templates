export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    id: "grandes",
    question: "¿Atienden perros grandes?",
    answer:
      "Si. Trabajamos por tamaño y tipo de pelaje. En el formulario puedes seleccionar Grande para ajustar el tiempo y el servicio.",
  },
  {
    id: "duracion",
    question: "¿Cuanto dura el servicio?",
    answer:
      "Depende del tamaño, pelaje y servicio. En general baño 60 min y spa completo 90 min. Confirmamos por WhatsApp.",
  },
  {
    id: "reagendar",
    question: "¿Puedo reagendar?",
    answer:
      "Si. Por ahora la reserva se prepara en el sitio y se confirma por WhatsApp. Luego se puede integrar agenda real.",
  },
  {
    id: "nerviosa",
    question: "¿Que pasa si mi mascota es nerviosa?",
    answer:
      "Tenemos manejo especial con mas tiempo y calma. Selecciona 'Mascota nerviosa' en tamaño y cuentanos detalles en comentarios.",
  },
];

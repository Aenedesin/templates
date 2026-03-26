export type AttentionType = {
  id: string;
  title: string;
  description: string;
};

export const attentionTypes: AttentionType[] = [
  {
    id: "pequenas",
    title: "Razas pequeñas",
    description:
      "Atencion rapida y delicada. Ideal para mantencion y cortes higienicos.",
  },
  {
    id: "medianas",
    title: "Razas medianas",
    description:
      "Equilibrio entre estilo e higiene. Ajustamos segun pelaje y necesidades.",
  },
  {
    id: "grandes",
    title: "Razas grandes",
    description:
      "Mas tiempo, mas calma y manejo seguro. Coordinamos detalles por WhatsApp.",
  },
  {
    id: "nerviosas",
    title: "Mascotas nerviosas",
    description:
      "Manejo respetuoso y pausado. Priorizamos bienestar antes que velocidad.",
  },
];

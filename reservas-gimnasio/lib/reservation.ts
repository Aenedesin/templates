import { z } from "zod";

import { getWhatsAppUrl, siteConfig, whatsappConfig } from "@/config/site";
import { services } from "@/config/services";

export const reservationSchema = z.object({
  name: z.string().min(2, "Ingresa tu nombre.").max(80, "El nombre es demasiado largo."),
  email: z.string().email("Ingresa un correo valido.").max(120, "El correo es demasiado largo."),
  phone: z
    .string()
    .min(8, "Ingresa un telefono valido.")
    .max(20, "El telefono es demasiado largo."),
  classId: z.string().min(1, "Selecciona el tipo de clase."),
  date: z.string().min(1, "Selecciona una fecha."),
  time: z.string().min(1, "Selecciona una hora."),
  comment: z.string().max(240, "El comentario no puede superar 240 caracteres.").optional(),
});

export type ReservationFormValues = z.infer<typeof reservationSchema>;

export function buildReservationMessage(values: ReservationFormValues) {
  const className =
    services.find((service) => service.id === values.classId)?.name ?? "Clase";

  const lines = [
    whatsappConfig.defaultMessage,
    "",
    `Nombre: ${values.name}`,
    `Correo: ${values.email}`,
    `Telefono: ${values.phone}`,
    `Clase: ${className}`,
    `Fecha: ${values.date}`,
    `Hora: ${values.time}`,
    values.comment?.trim() ? `Comentario: ${values.comment.trim()}` : undefined,
    "",
    `Horario del estudio: ${siteConfig.hoursLabel}`,
  ].filter(Boolean);

  return lines.join("\n");
}

export function buildReservationWhatsAppUrl(values: ReservationFormValues) {
  return getWhatsAppUrl(buildReservationMessage(values));
}

export async function simulateSubmit() {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return { ok: true as const };
}

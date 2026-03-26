import { z } from "zod";

import { getWhatsAppUrl, siteConfig, whatsappConfig } from "@/config/site";
import { services } from "@/config/services";

export const reservationSchema = z.object({
  ownerName: z
    .string()
    .min(2, "Ingresa el nombre del dueño.")
    .max(80, "El nombre es demasiado largo."),
  phone: z
    .string()
    .min(8, "Ingresa un telefono valido.")
    .max(20, "El telefono es demasiado largo."),
  email: z.string().email("Ingresa un correo valido.").max(120, "El correo es demasiado largo."),
  petName: z
    .string()
    .min(2, "Ingresa el nombre de la mascota.")
    .max(60, "El nombre es demasiado largo."),
  petSize: z.string().min(1, "Selecciona el tamaño de la mascota."),
  serviceId: z.string().min(1, "Selecciona un servicio."),
  date: z.string().min(1, "Selecciona una fecha."),
  time: z.string().min(1, "Selecciona una hora."),
  comments: z.string().max(240, "El comentario no puede superar 240 caracteres.").optional(),
});

export type ReservationFormValues = z.infer<typeof reservationSchema>;

export function buildReservationMessage(values: ReservationFormValues) {
  const serviceName =
    services.find((service) => service.id === values.serviceId)?.name ?? "Servicio";

  const lines = [
    whatsappConfig.defaultMessage,
    "",
    `Dueño: ${values.ownerName}`,
    `Telefono: ${values.phone}`,
    `Correo: ${values.email}`,
    `Mascota: ${values.petName}`,
    `Tamaño: ${values.petSize}`,
    `Servicio: ${serviceName}`,
    `Fecha: ${values.date}`,
    `Hora: ${values.time}`,
    values.comments?.trim() ? `Comentarios: ${values.comments.trim()}` : undefined,
    "",
    `Horario: ${siteConfig.hoursLabel}`,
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

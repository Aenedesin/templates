import { z } from "zod";

import { getWhatsAppUrl, whatsappConfig } from "@/config/site";

export const reservationSchema = z.object({
  firstName: z
    .string()
    .min(2, "Ingresa tu nombre.")
    .max(60, "El nombre es demasiado largo."),
  lastName: z
    .string()
    .min(2, "Ingresa tu apellido.")
    .max(60, "El apellido es demasiado largo."),
  phone: z
    .string()
    .min(8, "Ingresa un telefono valido.")
    .max(20, "El telefono es demasiado largo."),
  email: z.string().email("Ingresa un email valido.").max(120, "El email es demasiado largo."),
  serviceId: z.string().min(1, "Selecciona un servicio."),
  barberId: z.string().optional(),
  date: z.string().min(1, "Selecciona una fecha."),
  time: z.string().min(1, "Selecciona una hora."),
  comments: z
    .string()
    .max(320, "Los comentarios no pueden superar 320 caracteres.")
    .optional(),
});

export type ReservationFormValues = z.infer<typeof reservationSchema>;

export type ReservationPrepared = {
  summary: string;
  whatsappUrl: string;
};

export function buildReservationSummary({
  firstName,
  lastName,
  phone,
  email,
  serviceName,
  barberName,
  date,
  time,
  comments,
}: {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  serviceName: string;
  barberName?: string;
  date: string;
  time: string;
  comments?: string;
}) {
  const lines = [
    whatsappConfig.defaultMessage,
    "",
    `Nombre: ${firstName} ${lastName}`,
    `Telefono: ${phone}`,
    `Email: ${email}`,
    `Servicio: ${serviceName}`,
    barberName ? `Barbero: ${barberName}` : undefined,
    `Fecha: ${date}`,
    `Hora: ${time}`,
    comments?.trim() ? `Comentarios: ${comments.trim()}` : undefined,
  ].filter(Boolean);

  return lines.join("\n");
}

export async function prepareReservation(prepared: ReservationPrepared) {
  // Simulacion: aqui mas adelante se conecta a backend/calendario.
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { ok: true as const, prepared };
}

export function buildReservationWhatsAppUrl(message: string) {
  return getWhatsAppUrl(message);
}

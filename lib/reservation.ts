import { z } from "zod";

import { getWhatsAppUrl, siteConfig, whatsappConfig } from "@/config/site";
import { services } from "@/config/services";

export const reservationSchema = z.object({
  name: z.string().min(2, "Ingresa tu nombre.").max(80, "El nombre es demasiado largo."),
  phone: z
    .string()
    .min(8, "Ingresa un telefono valido.")
    .max(20, "El telefono es demasiado largo."),
  serviceId: z.string().min(1, "Selecciona un servicio."),
  date: z.string().min(1, "Selecciona una fecha."),
  time: z.string().min(1, "Selecciona una hora."),
});

export type ReservationFormValues = z.infer<typeof reservationSchema>;

export function buildReservationMessage(values: ReservationFormValues) {
  const serviceName =
    services.find((service) => service.id === values.serviceId)?.name ?? "Servicio";

  const lines = [
    whatsappConfig.defaultMessage,
    "",
    `Nombre: ${values.name}`,
    `Telefono: ${values.phone}`,
    `Servicio: ${serviceName}`,
    `Fecha: ${values.date}`,
    `Hora: ${values.time}`,
    "",
    `Horario del local: ${siteConfig.hoursLabel}`,
  ];

  return lines.join("\n");
}

export function buildReservationWhatsAppUrl(values: ReservationFormValues) {
  return getWhatsAppUrl(buildReservationMessage(values));
}

export async function simulateSubmit() {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return { ok: true as const };
}

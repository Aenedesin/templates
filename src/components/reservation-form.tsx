"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";

import { services } from "@/config/services";
import { siteConfig } from "@/config/site";
import {
  buildReservationSummary,
  buildReservationWhatsAppUrl,
  prepareReservation,
  reservationSchema,
  type ReservationFormValues,
} from "@/lib/reservation";

type FormErrors = Partial<Record<keyof ReservationFormValues, string>>;

const initialValues: ReservationFormValues = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  serviceId: "",
  barberId: "",
  date: "",
  time: "",
  comments: "",
};

export function ReservationForm() {
  const [values, setValues] = useState<ReservationFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState("");
  const [whatsAppHref, setWhatsAppHref] = useState("");
  const [summary, setSummary] = useState("");
  const [isPending, startTransition] = useTransition();

  const activeServices = services.filter((service) => service.active);

  const selectedService = values.serviceId
    ? activeServices.find((service) => service.id === values.serviceId)
    : undefined;

  const selectedBarber = values.barberId
    ? siteConfig.reservation.barbers.find(
        (barber) => barber.id === values.barberId,
      )
    : undefined;

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { value } = event.target;
    const name = event.target.name as keyof ReservationFormValues;

    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setSuccess("");
    setWhatsAppHref("");
    setSummary("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = reservationSchema.safeParse(values);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({
        firstName: fieldErrors.firstName?.[0],
        lastName: fieldErrors.lastName?.[0],
        phone: fieldErrors.phone?.[0],
        email: fieldErrors.email?.[0],
        serviceId: fieldErrors.serviceId?.[0],
        barberId: fieldErrors.barberId?.[0],
        date: fieldErrors.date?.[0],
        time: fieldErrors.time?.[0],
        comments: fieldErrors.comments?.[0],
      });
      return;
    }

    const serviceName = selectedService?.name ?? "Servicio";
    const barberName =
      selectedBarber?.id && selectedBarber.id !== "cualquier"
        ? selectedBarber.name
        : undefined;

    const preparedSummary = buildReservationSummary({
      firstName: parsed.data.firstName,
      lastName: parsed.data.lastName,
      phone: parsed.data.phone,
      email: parsed.data.email,
      serviceName,
      barberName,
      date: parsed.data.date,
      time: parsed.data.time,
      comments: parsed.data.comments,
    });

    const preparedHref = buildReservationWhatsAppUrl(preparedSummary);

    startTransition(() => {
      void prepareReservation({
        summary: preparedSummary,
        whatsappUrl: preparedHref,
      }).then(() => {
        setSuccess("Tu solicitud fue preparada correctamente.");
        setSummary(preparedSummary);
        setWhatsAppHref(preparedHref);
      });
    });
  };

  return (
    <form
      className="rounded-[32px] border border-black/6 bg-white p-6 shadow-[0_22px_70px_rgba(21,21,21,0.08)] sm:p-8"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Nombre"
          name="firstName"
          value={values.firstName}
          onChange={handleChange}
          placeholder="Ej. Andres"
          error={errors.firstName}
        />
        <FormField
          label="Apellido"
          name="lastName"
          value={values.lastName}
          onChange={handleChange}
          placeholder="Ej. Castillo"
          error={errors.lastName}
        />
        <FormField
          label="Telefono"
          name="phone"
          value={values.phone}
          onChange={handleChange}
          placeholder="Ej. +56 9 1234 5678"
          error={errors.phone}
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          placeholder="Ej. andres@email.com"
          error={errors.email}
        />
        <SelectField
          label="Servicio"
          name="serviceId"
          value={values.serviceId}
          onChange={handleChange}
          error={errors.serviceId}
          options={activeServices.map((service) => ({
            value: service.id,
            label: `${service.name} (${service.price})`,
          }))}
          placeholder="Selecciona un servicio"
        />
        <SelectField
          label="Barbero (opcional)"
          name="barberId"
          value={values.barberId ?? ""}
          onChange={handleChange}
          error={errors.barberId}
          options={siteConfig.reservation.barbers.map((barber) => ({
            value: barber.id,
            label: barber.name,
          }))}
          placeholder="Selecciona un barbero"
        />
        <FormField
          label="Fecha"
          name="date"
          type="date"
          value={values.date}
          onChange={handleChange}
          error={errors.date}
        />
        <FormField
          label="Hora"
          name="time"
          type="time"
          value={values.time}
          onChange={handleChange}
          error={errors.time}
        />
      </div>

      <div className="mt-5">
        <label
          htmlFor="comments"
          className="mb-2 block text-sm font-medium text-[var(--color-text)]"
        >
          Comentarios
        </label>
        <textarea
          id="comments"
          name="comments"
          value={values.comments ?? ""}
          onChange={handleChange}
          rows={5}
          placeholder="Ej. Quiero mantener laterales bajos, o agregar perfilado de barba."
          className="field min-h-[132px] resize-none"
        />
        {errors.comments ? <ErrorText message={errors.comments} /> : null}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="btn-primary justify-center disabled:opacity-70"
          disabled={isPending}
        >
          {isPending ? "Preparando solicitud..." : "Preparar solicitud"}
        </button>
        <p className="text-sm text-[color:rgba(21,21,21,0.58)]">
          Frontend listo para conectar con agenda real despues.
        </p>
      </div>

      {success ? (
        <div className="mt-6 space-y-4">
          <div className="flex items-start gap-3 rounded-3xl border border-[color:rgba(47,107,78,0.18)] bg-[color:rgba(47,107,78,0.08)] p-4 text-sm text-[var(--color-primary)]">
            <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
            <p>{success}</p>
          </div>

          {summary ? (
            <div className="rounded-[26px] border border-black/6 bg-[color:rgba(248,246,239,0.78)] p-5 text-sm leading-6 text-[color:rgba(21,21,21,0.78)]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-secondary)]">
                Resumen
              </p>
              <pre className="mt-3 whitespace-pre-wrap font-sans">{summary}</pre>
            </div>
          ) : null}

          {whatsAppHref ? (
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noreferrer"
              className="btn-accent justify-center"
            >
              <MessageCircle size={18} />
              Enviar por WhatsApp
            </a>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}

type BaseFieldProps = {
  label: string;
  name: keyof ReservationFormValues;
  value: string;
  error?: string;
  onChange: (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => void;
};

type FormFieldProps = BaseFieldProps & {
  type?: "text" | "email" | "date" | "time";
  placeholder?: string;
};

function FormField({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-[var(--color-text)]"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="field"
      />
      {error ? <ErrorText message={error} /> : null}
    </div>
  );
}

type SelectOption = { value: string; label: string };

type SelectFieldProps = Omit<BaseFieldProps, "value"> & {
  value: string;
  options: SelectOption[];
  placeholder: string;
};

function SelectField({
  label,
  name,
  value,
  onChange,
  error,
  options,
  placeholder,
}: SelectFieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-[var(--color-text)]"
      >
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className="field"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? <ErrorText message={error} /> : null}
    </div>
  );
}

function ErrorText({ message }: { message: string }) {
  return <p className="mt-2 text-sm text-[#9d2f2f]">{message}</p>;
}

"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, MessageCircle, Sparkles } from "lucide-react";

import { services } from "@/config/services";
import {
  buildReservationWhatsAppUrl,
  reservationSchema,
  simulateSubmit,
  type ReservationFormValues,
} from "@/lib/reservation";

type FormErrors = Partial<Record<keyof ReservationFormValues, string>>;

const initialValues: ReservationFormValues = {
  name: "",
  phone: "",
  serviceId: "",
  date: "",
  time: "",
};

export function ReservationForm() {
  const [values, setValues] = useState<ReservationFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState("");
  const [whatsAppHref, setWhatsAppHref] = useState("");
  const [isPending, startTransition] = useTransition();

  const activeServices = services.filter((service) => service.active !== false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { value } = event.target;
    const name = event.target.name as keyof ReservationFormValues;

    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setSuccess("");
    setWhatsAppHref("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = reservationSchema.safeParse(values);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        phone: fieldErrors.phone?.[0],
        serviceId: fieldErrors.serviceId?.[0],
        date: fieldErrors.date?.[0],
        time: fieldErrors.time?.[0],
      });
      return;
    }

    startTransition(() => {
      void simulateSubmit().then(() => {
        setSuccess("Tu solicitud se preparo correctamente.");
        setWhatsAppHref(buildReservationWhatsAppUrl(parsed.data));
        setValues(initialValues);
      });
    });
  };

  return (
    <form
      className="rounded-[var(--radius-2xl)] border border-black/6 bg-white/88 p-6 shadow-[var(--shadow-soft)] backdrop-blur sm:p-8"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-secondary)]">
            Reservas
          </p>
          <h3 className="mt-2 font-display text-3xl leading-tight text-[var(--color-text)]">
            Prepara tu solicitud
          </h3>
          <p className="mt-2 text-sm leading-7 text-[color:rgba(21,21,21,0.68)]">
            Te tomara menos de un minuto. Al final puedes enviarla directo por WhatsApp.
          </p>
        </div>
        <span className="hidden rounded-full border border-black/6 bg-[color:rgba(233,217,166,0.55)] px-4 py-2 text-xs font-semibold text-[color:rgba(21,21,21,0.74)] sm:inline-flex">
          Sin pagos online
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Nombre"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Ej. Diego Perez"
          error={errors.name}
        />
        <FormField
          label="Telefono"
          name="phone"
          value={values.phone}
          onChange={handleChange}
          placeholder="Ej. +56 9 1234 5678"
          error={errors.phone}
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
        <div className="flex items-end rounded-[24px] border border-[color:rgba(30,75,55,0.14)] bg-[color:rgba(30,75,55,0.05)] p-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/70 text-[var(--color-primary)]">
              <Sparkles size={18} />
            </span>
            <p className="text-sm leading-7 text-[color:rgba(21,21,21,0.72)]">
              Si tienes dudas, deja el horario aproximado.
              <span className="block font-semibold text-[var(--color-primary)]">
                Te respondemos rapido para confirmar.
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="btn-primary focus-ring justify-center disabled:opacity-70"
          disabled={isPending}
        >
          {isPending ? "Preparando..." : "Preparar reserva"}
        </button>
        <p className="text-sm text-[color:rgba(21,21,21,0.58)]">Respuesta por WhatsApp.</p>
      </div>

      {success ? (
        <div className="mt-6 grid gap-4">
          <div className="flex items-start gap-3 rounded-3xl border border-[color:rgba(47,107,78,0.18)] bg-[color:rgba(47,107,78,0.08)] p-4 text-sm text-[var(--color-primary)]">
            <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
            <p>{success}</p>
          </div>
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
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
};

type FormFieldProps = BaseFieldProps & {
  type?: "text" | "date" | "time";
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
  return (
    <p className="mt-2 text-sm text-[#8a2e2e]">
      {message}
    </p>
  );
}

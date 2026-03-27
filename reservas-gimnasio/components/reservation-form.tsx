"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";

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
  email: "",
  phone: "",
  classId: "",
  date: "",
  time: "",
  comment: "",
};

export function ReservationForm() {
  const [values, setValues] = useState<ReservationFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState("");
  const [whatsAppHref, setWhatsAppHref] = useState("");
  const [isPending, startTransition] = useTransition();

  const activeClasses = services.filter((service) => service.active !== false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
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
        email: fieldErrors.email?.[0],
        phone: fieldErrors.phone?.[0],
        classId: fieldErrors.classId?.[0],
        date: fieldErrors.date?.[0],
        time: fieldErrors.time?.[0],
        comment: fieldErrors.comment?.[0],
      });
      return;
    }

    startTransition(() => {
      void simulateSubmit().then(() => {
        setSuccess("Tu solicitud de reserva fue preparada correctamente.");
        setWhatsAppHref(buildReservationWhatsAppUrl(parsed.data));
        setValues(initialValues);
      });
    });
  };

  return (
    <form
      className="rounded-[var(--radius-2xl)] border border-white/12 bg-black/30 p-6 shadow-[var(--shadow-soft)] backdrop-blur sm:p-8"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
            Reservas
          </p>
          <h3 className="mt-2 font-display text-5xl tracking-[0.1em] text-white">
            Reserva tu clase
          </h3>
          <p className="mt-2 text-sm leading-7 text-white/70">
            Prepara tu solicitud y envia el resumen por WhatsApp para confirmar.
          </p>
        </div>
        <span className="hidden rounded-full border border-white/12 bg-white/6 px-4 py-2 text-xs font-semibold text-white/80 sm:inline-flex">
          Cupos limitados
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Nombre"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Ej. Camila Vargas"
          error={errors.name}
        />
        <FormField
          label="Correo"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          placeholder="Ej. camila@email.com"
          error={errors.email}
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
          label="Tipo de clase"
          name="classId"
          value={values.classId}
          onChange={handleChange}
          error={errors.classId}
          options={activeClasses.map((service) => ({
            value: service.id,
            label: service.name,
          }))}
          placeholder="Selecciona una clase"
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
        <label htmlFor="comment" className="mb-2 block text-sm font-medium text-white">
          Comentario (opcional)
        </label>
        <textarea
          id="comment"
          name="comment"
          value={values.comment ?? ""}
          onChange={handleChange}
          rows={4}
          placeholder="Ej. Primera vez, quiero recomendar clase segun nivel."
          className="field min-h-[120px] resize-none"
        />
        {errors.comment ? <ErrorText message={errors.comment} /> : null}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="btn-primary focus-ring justify-center disabled:opacity-70"
          disabled={isPending}
        >
          {isPending ? "Preparando..." : "Preparar reserva"}
        </button>
        <p className="text-sm text-white/60">Confirmacion por WhatsApp.</p>
      </div>

      {success ? (
        <div className="mt-6 grid gap-4">
          <div className="flex items-start gap-3 rounded-3xl border border-white/12 bg-white/6 p-4 text-sm text-white/90">
            <CheckCircle2 className="mt-0.5 shrink-0 text-[var(--color-accent)]" size={18} />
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
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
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
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-white">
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
      <label htmlFor={name} className="mb-2 block text-sm font-medium text-white">
        {label}
      </label>
      <select id={name} name={name} value={value} onChange={onChange} className="field">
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
  return <p className="mt-2 text-sm text-[#fca5a5]">{message}</p>;
}

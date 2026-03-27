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
  ownerName: "",
  phone: "",
  email: "",
  petName: "",
  petSize: "",
  serviceId: "",
  date: "",
  time: "",
  comments: "",
};

export function ReservationForm() {
  const [values, setValues] = useState<ReservationFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState("");
  const [whatsAppHref, setWhatsAppHref] = useState("");
  const [isPending, startTransition] = useTransition();

  const activeServices = services.filter((service) => service.active !== false);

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
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = reservationSchema.safeParse(values);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({
        ownerName: fieldErrors.ownerName?.[0],
        phone: fieldErrors.phone?.[0],
        email: fieldErrors.email?.[0],
        petName: fieldErrors.petName?.[0],
        petSize: fieldErrors.petSize?.[0],
        serviceId: fieldErrors.serviceId?.[0],
        date: fieldErrors.date?.[0],
        time: fieldErrors.time?.[0],
        comments: fieldErrors.comments?.[0],
      });
      return;
    }

    startTransition(() => {
      void simulateSubmit().then(() => {
        setSuccess("Tu solicitud fue preparada correctamente.");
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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:rgba(var(--color-primary-rgb),0.85)]">
            Reservas
          </p>
          <h3 className="mt-2 font-display text-3xl leading-tight text-[var(--color-text)]">
            Reserva para tu mascota
          </h3>
          <p className="mt-2 text-sm leading-7 text-[color:rgba(var(--color-text-rgb),0.72)]">
            Prepara la solicitud y enviala por WhatsApp para confirmar.
          </p>
        </div>
        <span className="hidden rounded-full border border-black/6 bg-[color:rgba(253,230,207,0.7)] px-4 py-2 text-xs font-semibold text-[color:rgba(var(--color-text-rgb),0.74)] sm:inline-flex">
          Atencion cuidadosa
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Nombre del dueno"
          name="ownerName"
          value={values.ownerName}
          onChange={handleChange}
          placeholder="Ej. Valentina Soto"
          error={errors.ownerName}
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
          label="Correo"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          placeholder="Ej. vale@email.com"
          error={errors.email}
        />
        <FormField
          label="Nombre de la mascota"
          name="petName"
          value={values.petName}
          onChange={handleChange}
          placeholder="Ej. Luna"
          error={errors.petName}
        />

        <SelectField
          label="Tamano"
          name="petSize"
          value={values.petSize}
          onChange={handleChange}
          error={errors.petSize}
          options={[
            { value: "pequeno", label: "Pequeno" },
            { value: "mediano", label: "Mediano" },
            { value: "grande", label: "Grande" },
            { value: "nervioso", label: "Mascota nerviosa (manejo especial)" },
          ]}
          placeholder="Selecciona el tamano"
        />

        <SelectField
          label="Servicio"
          name="serviceId"
          value={values.serviceId}
          onChange={handleChange}
          error={errors.serviceId}
          options={activeServices.map((service) => ({
            value: service.id,
            label: service.name,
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

        <div className="flex items-end rounded-[26px] border border-black/6 bg-[color:rgba(var(--color-primary-rgb),0.05)] p-5 sm:col-span-2">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/70 text-[var(--color-primary)]">
              <Sparkles size={18} />
            </span>
            <p className="text-sm leading-7 text-[color:rgba(var(--color-text-rgb),0.72)]">
              Si tu mascota es nerviosa, cuentanoslo en comentarios.
              <span className="block font-semibold text-[var(--color-primary)]">
                Ajustamos el manejo para que sea una buena experiencia.
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="comments"
          className="mb-2 block text-sm font-medium text-[var(--color-text)]"
        >
          Comentarios (opcional)
        </label>
        <textarea
          id="comments"
          name="comments"
          value={values.comments ?? ""}
          onChange={handleChange}
          rows={4}
          placeholder="Ej. Primera vez, es un poco nerviosa, pelaje largo."
          className="field min-h-[120px] resize-none"
        />
        {errors.comments ? <ErrorText message={errors.comments} /> : null}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="btn-primary focus-ring justify-center disabled:opacity-70"
          disabled={isPending}
        >
          {isPending ? "Preparando..." : "Preparar reserva"}
        </button>
        <p className="text-sm text-[color:rgba(var(--color-text-rgb),0.6)]">
          Confirmacion por WhatsApp.
        </p>
      </div>

      {success ? (
        <div className="mt-6 grid gap-4">
          <div className="flex items-start gap-3 rounded-3xl border border-[color:rgba(var(--color-primary-rgb),0.18)] bg-[color:rgba(var(--color-primary-rgb),0.08)] p-4 text-sm text-[var(--color-primary)]">
            <CheckCircle2 className="mt-0.5 shrink-0" size={18} />
            <p>{success}</p>
          </div>
          {whatsAppHref ? (
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noreferrer"
              className="btn-accent focus-ring justify-center"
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
  return <p className="mt-2 text-sm text-[#8a2e2e]">{message}</p>;
}


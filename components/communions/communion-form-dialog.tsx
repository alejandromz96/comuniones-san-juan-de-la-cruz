"use client";

import { FormEvent, useId, useMemo, useState } from "react";
import type { Communion } from "@/lib/communions";
import { Modal } from "@/components/ui/modal";
import { communionFormSchema } from "@/validation/communions";

export type CommunionFormValues = Communion;

type CommunionFormDialogProps = {
  initialValues?: CommunionFormValues;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (values: CommunionFormValues) => void;
  submitLabel: string;
  title: string;
};

const emptyValues: CommunionFormValues = {
  slug: "",
  date: "",
  hour: "12:00",
};

function buildSlugSuggestion(date: string, hour: string) {
  if (!date || !hour) {
    return "16-05-12-00";
  }

  const dateMatch = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const hourMatch = hour.match(/^(\d{2}):(\d{2})$/);

  if (!dateMatch || !hourMatch) {
    return "16-05-12-00";
  }

  return `${dateMatch[3]}-${dateMatch[2]}-${hourMatch[1]}-${hourMatch[2]}`;
}

export function CommunionFormDialog({
  initialValues,
  isSubmitting = false,
  onClose,
  onSubmit,
  submitLabel,
  title,
}: CommunionFormDialogProps) {
  const slugId = useId();
  const dateId = useId();
  const hourId = useId();
  const [values, setValues] = useState<CommunionFormValues>(initialValues ?? emptyValues);
  const [errors, setErrors] = useState<Partial<Record<keyof CommunionFormValues, string>>>({});
  const [isSlugTouched, setIsSlugTouched] = useState(Boolean(initialValues?.slug));

  const slugSuggestion = useMemo(
    () => buildSlugSuggestion(values.date, values.hour),
    [values.date, values.hour],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validated = communionFormSchema.safeParse({
      slug: values.slug.trim(),
      date: values.date.trim(),
      hour: values.hour.trim(),
    });

    if (!validated.success) {
      const fieldErrors = validated.error.flatten().fieldErrors;
      setErrors({
        slug: fieldErrors.slug?.[0],
        date: fieldErrors.date?.[0],
        hour: fieldErrors.hour?.[0],
      });
      return;
    }

    setErrors({});
    onSubmit(validated.data);
  }

  return (
    <Modal
      title={title}
      description="Completa la fecha y la hora. El identificador se autocompleta con ese valor, aunque puedes cambiarlo si quieres."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor={slugId} className="text-sm font-medium text-slate-700">
            Identificador
          </label>
          <input
            id={slugId}
            value={values.slug}
            disabled={isSubmitting}
            onChange={(event) => {
              setIsSlugTouched(true);
              setErrors((current) => ({ ...current, slug: undefined }));
              setValues((current) => ({ ...current, slug: event.target.value }));
            }}
            autoFocus
            className="field-control mt-2 min-h-12 w-full px-3 py-2"
            placeholder={slugSuggestion}
          />
          <p className="mt-2 text-xs text-slate-500">Formato recomendado: `16-05-12-00`.</p>
          {errors.slug ? <p className="mt-2 text-sm font-medium text-red-700">{errors.slug}</p> : null}
        </div>

        <div>
          <label htmlFor={dateId} className="text-sm font-medium text-slate-700">
            Fecha
          </label>
          <input
            id={dateId}
            type="date"
            value={values.date}
            disabled={isSubmitting}
            onChange={(event) => {
              setErrors((current) => ({ ...current, date: undefined }));
              setValues((current) => {
                const nextDate = event.target.value;
                const nextSlug = !isSlugTouched
                  ? nextDate || current.hour
                    ? buildSlugSuggestion(nextDate, current.hour)
                    : ""
                  : current.slug;

                return { ...current, date: nextDate, slug: nextSlug };
              });
            }}
            className="field-control mt-2 min-h-12 w-full px-3 py-2"
          />
          {errors.date ? <p className="mt-2 text-sm font-medium text-red-700">{errors.date}</p> : null}
        </div>

        <div>
          <label htmlFor={hourId} className="text-sm font-medium text-slate-700">
            Hora
          </label>
          <input
            id={hourId}
            type="time"
            value={values.hour}
            disabled={isSubmitting}
            onChange={(event) => {
              setErrors((current) => ({ ...current, hour: undefined }));
              setValues((current) => {
                const nextHour = event.target.value;
                const nextSlug = !isSlugTouched
                  ? current.date || nextHour
                    ? buildSlugSuggestion(current.date, nextHour)
                    : ""
                  : current.slug;

                return { ...current, hour: nextHour, slug: nextSlug };
              });
            }}
            className="field-control mt-2 min-h-12 w-full px-3 py-2"
          />
          {errors.hour ? <p className="mt-2 text-sm font-medium text-red-700">{errors.hour}</p> : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 flex min-h-12 w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitLabel}
        </button>
      </form>
    </Modal>
  );
}

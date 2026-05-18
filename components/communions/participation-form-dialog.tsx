"use client";

import { FormEvent, useId, useState } from "react";
import { Modal } from "@/components/ui/modal";
import type { CommunionChild, ParticipationItem } from "@/lib/communion-detail";
import { participationItemFormSchema } from "@/validation/participation-items";

type ParticipationFormDialogProps = {
  communionChildren: CommunionChild[];
  initialItem?: ParticipationItem;
  isSubmitting?: boolean;
  onClose: () => void;
  onSubmit: (values: {
    group: string;
    title: string;
    assignedPerson: string;
    relatedChildId: string | null;
    content: string;
  }) => Promise<void> | void;
  title: string;
};

type ParticipationFormState = {
  group: string;
  title: string;
  assignedPerson: string;
  relatedChildId: string;
  content: string;
};

export function ParticipationFormDialog({
  communionChildren,
  initialItem,
  isSubmitting = false,
  onClose,
  onSubmit,
  title,
}: ParticipationFormDialogProps) {
  const groupId = useId();
  const titleId = useId();
  const personId = useId();
  const childId = useId();
  const contentId = useId();
  const [values, setValues] = useState<ParticipationFormState>({
    group: initialItem?.group ?? "",
    title: initialItem?.title ?? "",
    assignedPerson: initialItem?.assignedPerson ?? "",
    relatedChildId: initialItem?.relatedChildId ?? "",
    content: initialItem?.content ?? "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ParticipationFormState, string>>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validated = participationItemFormSchema.safeParse({
      group: values.group,
      title: values.title,
      assignedPerson: values.assignedPerson,
      relatedChildId: values.relatedChildId || null,
      content: values.content,
    });

    if (!validated.success) {
      const fieldErrors = validated.error.flatten().fieldErrors;
      setErrors({
        group: fieldErrors.group?.[0],
        title: fieldErrors.title?.[0],
        assignedPerson: fieldErrors.assignedPerson?.[0],
        relatedChildId: fieldErrors.relatedChildId?.[0],
        content: fieldErrors.content?.[0],
      });
      return;
    }

    setErrors({});
    onSubmit(validated.data);
  }

  return (
    <Modal
      title={title}
      description="Define el grupo, el titulo y el contenido que se mostrara al desplegar la actividad."
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor={groupId} className="text-sm font-medium text-slate-700">
            Grupo
          </label>
          <input
            id={groupId}
            value={values.group}
            disabled={isSubmitting}
            onChange={(event) => {
              setErrors((current) => ({ ...current, group: undefined }));
              setValues((current) => ({ ...current, group: event.target.value }));
            }}
            autoFocus
            className="field-control mt-2 min-h-12 w-full px-3 py-2"
            placeholder="Lecturas"
          />
          {errors.group ? <p className="mt-2 text-sm font-medium text-red-700">{errors.group}</p> : null}
        </div>

        <div>
          <label htmlFor={titleId} className="text-sm font-medium text-slate-700">
            Titulo
          </label>
          <input
            id={titleId}
            value={values.title}
            disabled={isSubmitting}
            onChange={(event) => {
              setErrors((current) => ({ ...current, title: undefined }));
              setValues((current) => ({ ...current, title: event.target.value }));
            }}
            className="field-control mt-2 min-h-12 w-full px-3 py-2"
            placeholder="Primera lectura"
          />
          {errors.title ? <p className="mt-2 text-sm font-medium text-red-700">{errors.title}</p> : null}
        </div>

        <div>
          <label htmlFor={personId} className="text-sm font-medium text-slate-700">
            Persona asignada
          </label>
          <input
            id={personId}
            value={values.assignedPerson}
            disabled={isSubmitting}
            onChange={(event) => {
              setErrors((current) => ({ ...current, assignedPerson: undefined }));
              setValues((current) => ({ ...current, assignedPerson: event.target.value }));
            }}
            className="field-control mt-2 min-h-12 w-full px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor={childId} className="text-sm font-medium text-slate-700">
            Nino asociado
          </label>
          <select
            id={childId}
            value={values.relatedChildId}
            disabled={isSubmitting}
            onChange={(event) => {
              setErrors((current) => ({ ...current, relatedChildId: undefined }));
              setValues((current) => ({ ...current, relatedChildId: event.target.value }));
            }}
            className="field-control mt-2 min-h-12 w-full px-3 py-2"
          >
            <option value="">Sin nino asociado</option>
            {communionChildren.map((child) => (
              <option key={child.id} value={child.id}>
                {child.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={contentId} className="text-sm font-medium text-slate-700">
            Texto
          </label>
          <textarea
            id={contentId}
            value={values.content}
            disabled={isSubmitting}
            onChange={(event) => {
              setErrors((current) => ({ ...current, content: undefined }));
              setValues((current) => ({ ...current, content: event.target.value }));
            }}
            className="field-control mt-2 min-h-32 w-full px-3 py-3"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 flex min-h-12 w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Guardar
        </button>
      </form>
    </Modal>
  );
}

"use client";

import { Check } from "lucide-react";
import { FormEvent, useId, useState } from "react";
import { isValidEditPassword } from "@/components/communions/edit-mode";
import { Modal } from "@/components/ui/modal";

type EditModeAccessDialogProps = {
  description: string;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
};

export function EditModeAccessDialog({
  description,
  onClose,
  onConfirm,
  title = "Modo edición",
}: EditModeAccessDialogProps) {
  const passwordId = useId();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValidEditPassword(password)) {
      setError("La contraseña no es correcta.");
      return;
    }

    onConfirm();
  }

  return (
    <Modal title={title} description={description} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <label htmlFor={passwordId} className="text-sm font-medium text-slate-700">
          Contraseña
        </label>
        <input
          id={passwordId}
          type="password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setError("");
          }}
          autoFocus
          className="field-control mt-2 min-h-12 w-full px-3 py-2"
        />

        {error ? <p className="mt-3 text-sm font-medium text-red-700">{error}</p> : null}

        <button
          type="submit"
          className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
        >
          <Check aria-hidden="true" size={18} />
          Confirmar
        </button>
      </form>
    </Modal>
  );
}

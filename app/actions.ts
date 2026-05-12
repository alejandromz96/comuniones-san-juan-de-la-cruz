"use server";

import { redirect } from "next/navigation";
import {
  createChild,
  createMass,
  deleteChild,
  updateChild,
  updateMass,
} from "@/lib/mass-service";
import {
  createChildSchema,
  createMassSchema,
  updateChildSchema,
  updateMassSchema,
} from "@/validation/masses";
import { revalidatePath } from "next/cache";

export type ActionState = {
  message?: string;
  errors?: Record<string, string[] | undefined>;
};

export async function createMassAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const validated = createMassSchema.safeParse({
    name: formData.get("name"),
    benchesCount: formData.get("benchesCount"),
    seatsPerBench: formData.get("seatsPerBench"),
  });

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
    };
  }

  const mass = await createMass(validated.data);
  redirect(`/masses/${mass.id}`);
}

export async function updateMassAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const massId = String(formData.get("massId") ?? "");

  const validated = updateMassSchema.safeParse({
    name: formData.get("name"),
    benchesCount: formData.get("benchesCount"),
    seatsPerBench: formData.get("seatsPerBench"),
  });

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
    };
  }

  await updateMass(massId, validated.data);
  revalidatePath(`/masses/${massId}`);

  return {
    message: "Configuración actualizada.",
  };
}

export async function createChildAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const massId = String(formData.get("massId") ?? "");

  const validated = createChildSchema.safeParse({
    fullName: formData.get("fullName"),
  });

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
    };
  }

  await createChild(massId, validated.data);
  revalidatePath(`/masses/${massId}`);

  return {
    message: "Niño añadido.",
  };
}

export async function updateChildAction(formData: FormData) {
  const childId = String(formData.get("childId") ?? "");
  const massId = String(formData.get("massId") ?? "");

  const benchValue = formData.get("benchNumber");
  const seatValue = formData.get("seatNumber");

  const validated = updateChildSchema.safeParse({
    fullName: formData.get("fullName"),
    benchNumber: benchValue ? Number(benchValue) : null,
    seatNumber: seatValue ? Number(seatValue) : null,
  });

  if (!validated.success) {
    throw new Error("Los datos del niño no son válidos.");
  }

  await updateChild(childId, validated.data);
  revalidatePath(`/masses/${massId}`);
}

export async function deleteChildAction(formData: FormData) {
  const childId = String(formData.get("childId") ?? "");
  const massId = String(formData.get("massId") ?? "");

  await deleteChild(childId);
  revalidatePath(`/masses/${massId}`);
}

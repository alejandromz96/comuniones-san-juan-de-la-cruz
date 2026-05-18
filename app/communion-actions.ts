"use server";

import { revalidatePath } from "next/cache";
import type { CommunionDetail } from "@/lib/communion-detail";
import type { Communion } from "@/lib/communions";
import {
  createCommunion,
  deleteCommunion,
  getCommunionBySlug,
  getCommunionParticipationTemplates,
  getCommunionSummariesExceptSlug,
  getCommunions,
  saveCommunionDetail,
  updateCommunion,
} from "@/lib/communion-service";

export async function createCommunionAction(values: Communion) {
  await createCommunion(values);
  revalidatePath("/");
  return getCommunions();
}

export async function updateCommunionAction(originalSlug: string, values: Communion) {
  const updated = await updateCommunion(originalSlug, values);
  revalidatePath("/");
  revalidatePath(`/comunion/${originalSlug}`);
  if (originalSlug !== updated.slug) {
    revalidatePath(`/comunion/${updated.slug}`);
  }

  return {
    communions: await getCommunions(),
    updated,
  };
}

export async function deleteCommunionAction(slug: string) {
  await deleteCommunion(slug);
  revalidatePath("/");
  revalidatePath(`/comunion/${slug}`);
  return getCommunions();
}

export async function saveCommunionDetailAction(slug: string, detail: CommunionDetail) {
  const result = await saveCommunionDetail(slug, detail);

  if (!result) {
    throw new Error("Comunion no encontrada.");
  }

  revalidatePath(`/comunion/${slug}`);
  return result;
}

export async function getCommunionDetailAction(slug: string) {
  return getCommunionBySlug(slug);
}

export async function getCommunionsForParticipationImportAction(currentSlug: string) {
  return getCommunionSummariesExceptSlug(currentSlug);
}

export async function getParticipationTemplatesAction(sourceSlug: string) {
  return getCommunionParticipationTemplates(sourceSlug);
}

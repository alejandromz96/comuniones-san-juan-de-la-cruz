import { z } from "zod";

export const createMassSchema = z.object({
  name: z.string().trim().min(3, "El nombre de la misa es obligatorio."),
  benchesCount: z.coerce.number().int().min(1, "Debe haber al menos un banco.").max(20),
  seatsPerBench: z.coerce.number().int().min(1, "Debe haber al menos una silla.").max(12),
});

export const updateMassSchema = createMassSchema;

export const createChildSchema = z.object({
  fullName: z.string().trim().min(3, "El nombre del niño es obligatorio."),
});

export const updateChildSchema = z.object({
  fullName: z.string().trim().min(3, "El nombre del niño es obligatorio."),
  benchNumber: z.coerce.number().int().min(1).nullable(),
  seatNumber: z.coerce.number().int().min(1).nullable(),
});

export type CreateMassValues = z.infer<typeof createMassSchema>;
export type UpdateMassValues = z.infer<typeof updateMassSchema>;
export type CreateChildValues = z.infer<typeof createChildSchema>;
export type UpdateChildValues = z.infer<typeof updateChildSchema>;

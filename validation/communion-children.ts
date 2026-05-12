import { z } from "zod";

export const communionChildFormSchema = z.object({
  name: z.string().trim().min(2, "El nombre del niño es obligatorio."),
  seatNumber: z
    .union([z.literal(""), z.coerce.number().int().min(1, "El asiento debe ser al menos 1.")])
    .transform((value) => (value === "" ? null : value)),
});

export type CommunionChildFormValues = z.infer<typeof communionChildFormSchema>;

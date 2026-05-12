import { z } from "zod";

export const communionSlugSchema = z.string().trim().regex(
  /^\d{2}-\d{2}-\d{2}-\d{2}$/,
  "Usa formato DD-MM-HH-MM, por ejemplo 16-05-12-00.",
);

export const communionFormSchema = z.object({
  slug: communionSlugSchema,
  date: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Selecciona una fecha válida."),
  hour: z.string().trim().regex(/^\d{2}:\d{2}$/, "Selecciona una hora válida."),
});

export type CommunionFormInput = z.infer<typeof communionFormSchema>;

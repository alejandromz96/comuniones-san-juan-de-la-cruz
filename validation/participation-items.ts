import { z } from "zod";

export const participationItemFormSchema = z.object({
  group: z.string().trim().min(1, "El grupo es obligatorio."),
  title: z.string().trim().min(1, "El título es obligatorio."),
  assignedPerson: z.string().trim(),
  relatedChildId: z.string().trim().nullable(),
  content: z.string().trim(),
});

export type ParticipationItemFormValues = z.infer<typeof participationItemFormSchema>;

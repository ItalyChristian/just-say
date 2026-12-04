import { z } from "zod";

export const createMessageRequestSchema = z.object({
  content: z.string().trim().min(1, "A mensagem não pode estar vazia."),
  authorId: z.string().uuid("Autor inválido."),
  type: z.enum(["public", "internal"]),
});

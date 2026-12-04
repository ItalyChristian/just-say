import {
  slaPrioritySchema,
  slaStatusSchema,
} from "@/entities/sla/validations/sla.validations";
import { z } from "zod";

export const ticketStateSchema = z.object({
  sla_pausado: z.boolean(),
  aberto_em: z.string().datetime(),
  resolvido_em: z.string().datetime().nullable(),
  fechado_em: z.string().datetime().nullable(),
});

export const ticketTimestampsSchema = z.object({
  atualizado_em: z.string().datetime(),
  primeira_resposta_em: z.string().datetime().nullable(),
  prazo_primeira_resposta: z.string().datetime(),
  prazo_resolucao: z.string().datetime(),
});

export const ticketSchema = z
  .object({
    id: z.string().uuid(),
    numero: z.number().int().positive(),
    titulo: z.string().min(1),
    descricao: z.string().min(1),
    categoria_id: z.string().uuid().nullable(),
    grupo_id: z.string().uuid().nullable(),
    prioridade: slaPrioritySchema,
    status: slaStatusSchema,
    solicitante_id: z.string().uuid(),
    responsavel_id: z.string().uuid().nullable().optional(),
  })
  .merge(ticketTimestampsSchema)
  .merge(ticketStateSchema);

export const createTicketRequestSchema = z.object({
  title: z.string().trim().min(1, "Informe o assunto do chamado."),
  description: z
    .string()
    .trim()
    .min(15, "A descrição deve ter pelo menos 15 caracteres."),
  categoryId: z
    .preprocess(
      (value) => (value === "" ? null : value),
      z.string().uuid("Selecione uma categoria válida.").nullable(),
    )
    .optional()
    .transform((value) => value ?? null),
  requesterId: z.string().uuid("Solicitante inválido."),
});

export const updateTicketCategoryRequestSchema = z.object({
  categoryId: z.string().uuid("Selecione uma categoria válida."),
  userId: z.string().uuid("Usuário inválido."),
});

export const assignTicketRequestSchema = z.object({
  responsibleId: z.string().uuid("Consultor inválido."),
  userId: z.string().uuid("Usuário inválido."),
});

export const updateTicketStatusRequestSchema = z.object({
  status: slaStatusSchema,
  reason: z.string().trim().min(1, "Informe o motivo da alteração."),
  userId: z.string().uuid("Usuário inválido."),
});

export const ticketPatchRequestSchema = z.union([
  updateTicketCategoryRequestSchema,
  assignTicketRequestSchema,
  updateTicketStatusRequestSchema,
]);

export type Ticket = z.infer<typeof ticketSchema>;

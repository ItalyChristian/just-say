import { SlaPriority } from "@/entities/sla/sla-priority.types";
import { SlaStatus } from "@/entities/sla/sla-status.types";
import { Ticket } from "@/entities/ticket/ticket.types";
import dados from "@/mocks/dados.json";

type HistoryEntry = {
  id: string;
  chamado_id: string;
  tipo: string;
  de?: string | null;
  para?: string | null;
  usuario_id: string;
  motivo?: string | null;
  ocorrido_em: string;
};

interface TicketMockState {
  tickets: Ticket[];
  history: HistoryEntry[];
  seedSignature: string;
}

const globalForTicketMockDb = globalThis as typeof globalThis & {
  __JustSayTicketMockState?: TicketMockState;
};

const seedSignature = JSON.stringify(dados.chamados);
const existingState = globalForTicketMockDb.__JustSayTicketMockState;
const state =
  existingState?.seedSignature === seedSignature
    ? existingState
    : (globalForTicketMockDb.__JustSayTicketMockState = {
        tickets: dados.chamados as Ticket[],
        history: [],
        seedSignature,
      });

export const ticketMockDb = {
  list: () => state.tickets,
  find: (ticketId: string) =>
    state.tickets.find((ticket) => ticket.id === ticketId),
  create: ({
    title,
    description,
    categoryId,
    groupId,
    requesterId,
  }: {
    title: string;
    description: string;
    categoryId: string | null;
    groupId: string | null;
    requesterId: string;
  }) => {
    const openedAt = new Date();
    const openedAtIso = openedAt.toISOString();
    const policy = dados.sla.find((item) => item.prioridade === "media");
    if (!policy)
      throw new Error("Política de SLA para prioridade média ausente.");

    const ticket: Ticket = {
      id: crypto.randomUUID(),
      numero: Math.max(0, ...state.tickets.map((item) => item.numero)) + 1,
      titulo: title,
      descricao: description,
      categoria_id: categoryId,
      grupo_id: groupId,
      prioridade: SlaPriority.MEDIUM,
      status: SlaStatus.OPEN,
      solicitante_id: requesterId,
      aberto_em: openedAtIso,
      atualizado_em: openedAtIso,
      primeira_resposta_em: null,
      prazo_primeira_resposta: new Date(
        openedAt.getTime() + policy.primeira_resposta_horas * 60 * 60 * 1000,
      ).toISOString(),
      prazo_resolucao: new Date(
        openedAt.getTime() + policy.resolucao_horas * 60 * 60 * 1000,
      ).toISOString(),
      sla_pausado: false,
      resolvido_em: null,
      fechado_em: null,
    };
    state.tickets.push(ticket);
    return ticket;
  },

  setCategory: (
    ticketId: string,
    categoryId: string,
    groupId: string,
    userId: string,
  ) => {
    const ticket = state.tickets.find((item) => item.id === ticketId);
    if (!ticket || ticket.categoria_id) return null;

    const now = new Date().toISOString();
    ticket.categoria_id = categoryId;
    ticket.grupo_id = groupId;
    ticket.atualizado_em = now;
    state.history.push({
      id: crypto.randomUUID(),
      chamado_id: ticket.id,
      tipo: "categoria",
      de: null,
      para: categoryId,
      usuario_id: userId,
      motivo: "Categoria definida pelo consultor",
      ocorrido_em: now,
    });
    return ticket;
  },

  assign: (ticketId: string, userId: string) => {
    const ticket = state.tickets.find((item) => item.id === ticketId);
    if (!ticket || ticket.responsavel_id) return null;

    ticket.responsavel_id = userId;
    state.history.push({
      id: crypto.randomUUID(),
      chamado_id: ticket.id,
      tipo: "atribuicao",
      de: null,
      para: userId,
      usuario_id: userId,
      motivo: "Chamado assumido para atendimento",
      ocorrido_em: new Date().toISOString(),
    });
    return ticket;
  },

  updateStatus: (
    ticketId: string,
    status: Ticket["status"],
    reason: string,
    userId: string,
  ) => {
    const ticket = state.tickets.find((item) => item.id === ticketId);
    if (!ticket || ticket.status === status) return null;

    const previousStatus = ticket.status;
    const now = new Date().toISOString();
    ticket.status = status;
    ticket.atualizado_em = now;
    ticket.sla_pausado = status === "aguardando_cliente";
    ticket.resolvido_em = status === "resolvido" ? now : null;
    ticket.fechado_em = status === "fechado" ? now : null;
    state.history.push({
      id: crypto.randomUUID(),
      chamado_id: ticket.id,
      tipo: "status",
      de: previousStatus,
      para: status,
      usuario_id: userId,
      motivo: reason,
      ocorrido_em: now,
    });
    return ticket;
  },
};

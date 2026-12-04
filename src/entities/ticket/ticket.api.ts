import { Ticket } from "@/entities/ticket/ticket.types";
import { http } from "@/shared/lib/http-client.lib";
import { SlaStatus } from "../sla/sla-status.types";
import { ticketSchema } from "./validations/ticket.validations";
import { z } from "zod";

export async function getTickets(): Promise<Ticket[]> {
  const tickets = await http<unknown>("/tickets");
  return z.array(ticketSchema).parse(tickets);
}

export function createTicket(input: {
  title: string;
  description: string;
  categoryId: string | null;
  requesterId: string;
}) {
  return http<Ticket>("/tickets", {
    method: "POST",
    data: input,
  });
}

export function setTicketCategory(
  ticketId: string,
  categoryId: string,
  userId: string,
) {
  return http<Ticket>(`/tickets/${ticketId}`, {
    method: "PATCH",
    data: { categoryId, userId },
  });
}

export function updateTicketStatus(
  ticketId: string,
  status: SlaStatus,
  reason: string,
  userId: string,
) {
  return http<Ticket>(`/tickets/${ticketId}`, {
    method: "PATCH",
    data: { status, reason, userId },
  });
}

export function assignTicket(ticketId: string, userId: string) {
  return http<Ticket>(`/tickets/${ticketId}`, {
    method: "PATCH",
    data: { responsibleId: userId, userId },
  });
}

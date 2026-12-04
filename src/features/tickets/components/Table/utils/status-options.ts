import { slaStatusOptions } from "@/entities/sla/sla-status-options-map";
import { TicketSlaFilterValue } from "@/entities/sla/ticket-sla";
import { withAllOption } from "@/shared/components/Select";

export const statusFilter = withAllOption(slaStatusOptions, {
  label: "Todos os status",
});

export const slaOptions = withAllOption<TicketSlaFilterValue>(
  [
    { label: "No prazo", value: "on-track" },
    { label: "Em risco", value: "at-risk" },
    { label: "Excedido", value: "overdue" },
    { label: "Cumprido", value: "completed" },
    { label: "Prazo indisponível", value: "unknown" },
  ],
  { label: "Todos os SLAs" },
);

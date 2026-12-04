import { SlaStatus } from "@/entities/sla/sla-status.types";
import { Ticket } from "@/entities/ticket/ticket.types";
import { User } from "@/entities/user/user.types";

export interface ChatHeaderProps {
  ticket: Ticket;
  users: User[];
  typingLabel?: string | null;
  onAssume: () => void;
  isAssuming: boolean;
}

export interface TicketStatusControlProps {
  ticketId: string;
  status: SlaStatus;
}

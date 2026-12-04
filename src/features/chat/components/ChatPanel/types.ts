import { Ticket } from "@/entities/ticket/ticket.types";
import { User } from "@/entities/user/user.types";

export interface ChatPanelProps {
  ticket: Ticket;
  users: User[];
  typingLabel?: string | null;
  onBackToQueue?: () => void;
}

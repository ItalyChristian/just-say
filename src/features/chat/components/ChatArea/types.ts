import { Ticket } from "@/entities/ticket/ticket.types";
import { User } from "@/entities/user/user.types";

export interface ChatAreaProps {
  selectedTicket: Ticket | null;
  users: User[];
  typingLabel?: string | null;
  onBackToQueue: () => void;
}

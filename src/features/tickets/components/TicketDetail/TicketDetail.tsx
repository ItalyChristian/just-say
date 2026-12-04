"use client";

import { canUserAccessTicket } from "@/entities/ticket/ticket-access";
import { useTickets } from "@/entities/ticket/useTickets";
import { useUsers } from "@/entities/user/useUsers";
import { ChatPanel } from "@/features/chat/components/ChatPanel/ChatPanel";
import { useTypingState } from "@/features/chat/hooks/useTyping";
import { LoadingState } from "@/shared/components/LoadingState";
import { useAuth } from "@/shared/contexts/session.context";
import { findById } from "@/shared/utils/find-by-id";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import * as styles from "./ticket-detail.css";
import { TicketDetailEmptyState } from "./TicketDetailEmptyState";

interface TicketDetailProps {
  id: string;
}

export const TicketDetail = ({ id }: TicketDetailProps) => {
  const router = useRouter();
  const { user, isLoading: isLoadingAuth } = useAuth();
  const { getTypingLabel } = useTypingState();

  const { data: tickets = [], isLoading: isLoadingTickets } = useTickets();
  const { data: users = [], isLoading: isLoadingUsers } = useUsers();

  useEffect(() => {
    if (!isLoadingAuth && !user) {
      router.push("/");
    }
  }, [user, isLoadingAuth, router]);

  const ticket = findById(tickets, id);

  if (!user) {
    return null;
  }

  if (isLoadingAuth || isLoadingTickets || isLoadingUsers) {
    return (
      <div className={styles.page}>
        <LoadingState size="lg" label="Carregando chamado..." />
      </div>
    );
  }

  if (!ticket || !canUserAccessTicket(ticket, user)) {
    return <TicketDetailEmptyState />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <ChatPanel
          ticket={ticket}
          users={users}
          typingLabel={getTypingLabel(ticket.id)}
        />
      </div>
    </div>
  );
};

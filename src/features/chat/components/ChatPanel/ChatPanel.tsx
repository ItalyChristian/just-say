"use client";

import { MessageWithAuthor } from "@/entities/chat/message.types";
import { useMessages } from "@/entities/chat/useMessages";
import { useAssignTicket } from "@/entities/ticket/useTickets";
import { UserRole } from "@/entities/user/user-roles.enum";
import { LoadingState } from "@/shared/components/LoadingState";
import { useAuth } from "@/shared/contexts/session.context";
import { backLink } from "@/shared/styles/components/back-link.css";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { ChatHeader } from "../ChatHeader/ChatHeader";
import { MessageComposer } from "../MessageComposer/MessageComposer";
import { MessageList } from "../MessageList/MessageList";
import * as styles from "./chat-panel.css";
import { ChatPanelProps } from "./types";

export function ChatPanel({
  ticket,
  users,
  typingLabel,
  onBackToQueue,
}: ChatPanelProps) {
  const { user } = useAuth();
  const { data: messages = [], isLoading } = useMessages(ticket.id);
  const assignMutation = useAssignTicket(ticket.id);
  const router = useRouter();

  const isClient = user?.perfil === UserRole.CLIENT;
  const visibleMessages = isClient
    ? messages.filter((message) => message.tipo === "public")
    : messages;

  const enrichedMessages: MessageWithAuthor[] = visibleMessages.map((m) => ({
    ...m,
    autor: users.find((u) => u.id === m.autor_id) ?? null,
  }));

  const handleAssume = async () => {
    if (!user) return;
    try {
      await assignMutation.mutateAsync(user.id);
      router.push(`/tickets/${ticket.id}`);
    } catch {
      toast.error("Não foi possível assumir o chamado. Tente novamente.");
    }
  };

  const backToQueueControl = onBackToQueue ? (
    <button className={backLink} onClick={onBackToQueue} type="button">
      <ArrowLeft size={16} />
      Voltar para a fila
    </button>
  ) : (
    <Link href="/chat" className={backLink}>
      <ArrowLeft size={16} />
      Voltar para a fila
    </Link>
  );

  const dashboardControl = !onBackToQueue ? (
    <Link href="/dashboard" className={backLink}>
      <ArrowLeft size={16} />
      Voltar para a Dashboard
    </Link>
  ) : null;

  if (isLoading) {
    return (
      <div className={styles.panel}>
        {dashboardControl}
        {backToQueueControl}
        <ChatHeader
          ticket={ticket}
          users={users}
          typingLabel={typingLabel}
          onAssume={() => {}}
          isAssuming={assignMutation.isPending}
        />
        <LoadingState size="md" label="Carregando conversa..." />
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      {dashboardControl}
      {backToQueueControl}
      <ChatHeader
        ticket={ticket}
        users={users}
        typingLabel={typingLabel}
        onAssume={handleAssume}
        isAssuming={assignMutation.isPending}
      />

      <MessageList messages={enrichedMessages} isLoading={isLoading} />

      <MessageComposer ticketId={ticket.id} />
    </div>
  );
}

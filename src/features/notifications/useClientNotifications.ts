"use client";

import { AppNotification } from "@/entities/notifications/notifications.types";
import { Ticket } from "@/entities/ticket/ticket.types";
import { useAuth } from "@/shared/contexts/session.context";
import { RealtimeEvent } from "@/shared/hooks/real-time-events.types";
import { websocketMock } from "@/shared/lib/websocket-mock";
import { useCallback, useEffect, useState } from "react";

export function useClientNotifications(tickets: Ticket[]) {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  const buildNotification = useCallback(
    (event: RealtimeEvent): AppNotification | null => {
      if (!user || user.perfil !== "cliente") return null;

      const ticket = tickets.find((t) => t.id === event.payload.ticket_id);
      if (!ticket) return null;

      if (ticket.solicitante_id !== user.id) return null;

      // 1. Nova mensagem pública
      if (
        event.tipo === "mensagem.adicionada" &&
        event.payload.tipo === "public"
      ) {
        // Ignora se a mensagem for do próprio cliente
        if (event.payload.autor_id === user.id) return null;

        return {
          id: event.payload.id,
          ticketId: ticket.id,
          ticketNumero: ticket.numero,
          type: "message",
          title: "Nova mensagem recebida",
          body: `Chamado #TK-${ticket.numero}: "${event.payload.conteudo.slice(0, 60)}..."`,
          createdAt: event.payload.criado_em,
          read: false,
        };
      }

      // 2. Mudança de status
      if (event.tipo === "status.alterado") {
        return {
          id: `status-${Date.now()}`,
          ticketId: ticket.id,
          ticketNumero: ticket.numero,
          type: "status",
          title: "Status atualizado",
          body: `Seu chamado #TK-${ticket.numero} foi movido para "${event.payload.para}".`,
          createdAt: new Date().toISOString(),
          read: false,
        };
      }

      // Nota interna e chamado.atribuido são ignorados (return null)
      return null;
    },
    [user, tickets],
  );

  useEffect(() => {
    const unsubscribe = websocketMock.subscribe((event) => {
      const newNotif = buildNotification(event);
      if (newNotif) {
        setNotifications((prev) => [newNotif, ...prev]);
      }
    });

    return unsubscribe;
  }, [buildNotification]);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return { notifications, unreadCount, markAsRead, markAllAsRead };
}

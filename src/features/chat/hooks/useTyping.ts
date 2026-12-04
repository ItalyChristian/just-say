"use client";

import { useAuth } from "@/shared/contexts/session.context";
import { useRealtimeEvents } from "@/shared/hooks/useRealTimeEvents";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TYPING_TTL_MS, TypingEntry, TypingPayload } from "./typing.types";

export function useTypingState() {
  const { user } = useAuth();
  const [typingByTicket, setTypingByTicket] = useState<
    Record<string, TypingEntry>
  >({});
  const timersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const handleTyping = useCallback(
    (payload: TypingPayload) => {
      if (payload.usuario_id === user?.id) return;

      if (timersRef.current[payload.ticket_id]) {
        clearTimeout(timersRef.current[payload.ticket_id]);
      }

      setTypingByTicket((current) => {
        const next = { ...current };
        if (payload.digitando) {
          next[payload.ticket_id] = {
            nome: payload.nome,
            expiresAt: Date.now() + TYPING_TTL_MS,
          };
        } else {
          delete next[payload.ticket_id];
        }
        return next;
      });

      if (payload.digitando) {
        timersRef.current[payload.ticket_id] = setTimeout(() => {
          setTypingByTicket((current) => {
            if (!(payload.ticket_id in current)) return current;
            const next = { ...current };
            delete next[payload.ticket_id];
            return next;
          });
          delete timersRef.current[payload.ticket_id];
        }, TYPING_TTL_MS);
      }
    },
    [user?.id],
  );

  useRealtimeEvents(handleTyping);

  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach(clearTimeout);
      timersRef.current = {};
    };
  }, []);

  const typingTicketIds = useMemo(
    () => new Set(Object.keys(typingByTicket)),
    [typingByTicket],
  );

  const getTypingLabel = useCallback(
    (ticketId: string | null | undefined): string | null => {
      if (!ticketId) return null;
      const entry = typingByTicket[ticketId];
      return entry ? `${entry.nome} digitando` : null;
    },
    [typingByTicket],
  );

  return {
    typingByTicket,
    typingTicketIds,
    getTypingLabel,
  };
}

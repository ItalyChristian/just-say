"use client";

import { websocketMock } from "@/shared/lib/websocket-mock";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { RealtimeEvent } from "./real-time-events.types";

export function useRealtimeEvents(
  onTyping?: (
    payload: Extract<RealtimeEvent, { tipo: "usuario.digitando" }>["payload"],
  ) => void,
) {
  const queryClient = useQueryClient();

  useEffect(() => {
    websocketMock.connect();

    const unsubscribe = websocketMock.subscribe((event: RealtimeEvent) => {
      switch (event.tipo) {
        case "mensagem.adicionada":
          queryClient.invalidateQueries({
            queryKey: ["messages", event.payload.ticket_id],
          });
          queryClient.invalidateQueries({ queryKey: ["tickets"] });
          break;
        case "chamado.atribuido":
        case "chamado.categoria_alterada":
        case "status.alterado":
        case "chamado.aberto":
          queryClient.invalidateQueries({ queryKey: ["tickets"] });
          break;
        case "usuario.digitando":
          onTyping?.(event.payload);
          break;
      }
    });

    return () => {
      unsubscribe();
      websocketMock.disconnect();
    };
  }, [queryClient, onTyping]);
}

import { Message } from "@/entities/chat/message.types";
import { UserRole } from "@/entities/user/user-roles.enum";

/**
 * Tipos de eventos do WebSocket (conforme requisito).
 */
export type RealtimeEvent =
  | { tipo: "chamado.aberto"; payload: { ticket_id: string; ticket: unknown } }
  | {
      tipo: "chamado.atribuido";
      payload: { ticket_id: string; consultor_id: string };
    }
  | {
      tipo: "chamado.categoria_alterada";
      payload: { ticket_id: string };
    }
  | { tipo: "mensagem.adicionada"; payload: Message }
  | {
      tipo: "usuario.digitando";
      payload: {
        ticket_id: string;
        usuario_id: string;
        nome: string;
        perfil: UserRole;
        digitando: boolean;
      };
    }
  | {
      tipo: "status.alterado";
      payload: {
        ticket_id: string;
        de: string;
        para: string;
        motivo: string;
        usuario_id: string;
      };
    };

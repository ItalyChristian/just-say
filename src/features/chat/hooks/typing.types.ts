export interface TypingPayload {
  ticket_id: string;
  usuario_id: string;
  nome: string;
  digitando: boolean;
}

export interface TypingEntry {
  nome: string;
  expiresAt: number;
}

export const TYPING_TTL_MS = 2500;

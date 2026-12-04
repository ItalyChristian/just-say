export type NotificationType = "message" | "status";

export interface AppNotification {
  id: string;
  ticketId: string;
  ticketNumero: number;
  type: NotificationType;
  title: string;
  body: string;
  createdAt: string; // ISO
  read: boolean;
}

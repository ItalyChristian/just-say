"use client";

import { Ticket } from "@/entities/ticket/ticket.types";
import { useClientNotifications } from "@/features/notifications/useClientNotifications";
import { Button } from "@radix-ui/themes";
import { Bell, MessageSquare, RefreshCw } from "lucide-react";
import { useState } from "react";
import * as styles from "./notification-bell.css";

interface NotificationBellProps {
  tickets: Ticket[];
}

export function NotificationBell({ tickets }: NotificationBellProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead } =
    useClientNotifications(tickets);

  return (
    <div className={styles.container}>
      <Button
        type="button"
        className={styles.bellButton}
        onClick={() => setIsOpen((o) => !o)}
        aria-label={`Notificações, ${unreadCount} não lidas`}
      >
        <Bell size={22} />
        {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
      </Button>

      {isOpen && (
        <>
          <div className={styles.overlay} onClick={() => setIsOpen(false)} />
          <div className={styles.panel}>
            <div className={styles.header}>
              <span className={styles.title}>Notificações</span>
              {unreadCount > 0 && (
                <button
                  className={styles.markAll}
                  onClick={markAllAsRead}
                  type="button"
                >
                  Marcar todas como lidas
                </button>
              )}
            </div>

            <div className={styles.list}>
              {notifications.length === 0 ? (
                <p className={styles.empty}>Nenhuma notificação.</p>
              ) : (
                notifications.map((notif) => (
                  <button
                    key={notif.id}
                    type="button"
                    className={`${styles.item} ${!notif.read ? styles.unread : ""}`}
                    onClick={() => markAsRead(notif.id)}
                  >
                    <div className={`${styles.icon} ${styles[notif.type]}`}>
                      {notif.type === "message" ? (
                        <MessageSquare size={16} />
                      ) : (
                        <RefreshCw size={16} />
                      )}
                    </div>

                    <div className={styles.content}>
                      <div className={styles.itemTitle}>{notif.title}</div>
                      <div className={styles.itemBody}>{notif.body}</div>
                      <div className={styles.itemMeta}>
                        #{notif.ticketNumero} ·{" "}
                        {new Date(notif.createdAt).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                    {!notif.read && <div className={styles.dot} />}
                  </button>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

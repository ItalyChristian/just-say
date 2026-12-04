"use client";

import { priorityBadge, priorityLabels } from "@/entities/sla/sla-priority-map";
import { SlaStatus } from "@/entities/sla/sla-status.types";
import { useCategories } from "@/entities/ticket/category/useCategories";
import { statusBadge, statusLabel } from "@/entities/ticket/ticket-status-map";
import { useSetTicketCategory } from "@/entities/ticket/useTickets";
import { UserRole } from "@/entities/user/user-roles.enum";
import { Select } from "@/shared/components/Select";
import { useAuth } from "@/shared/contexts/session.context";
import { useReferenceDate } from "@/shared/hooks/useReferenceDate";
import { findById } from "@/shared/utils/find-by-id";
import { formatDateTimeWithTz } from "@/shared/utils/format-date";
import { CheckCircle2, Clock, Info, Tag, User as UserIcon } from "lucide-react";
import { useState } from "react";
import * as styles from "./chat-header.css";
import { TicketStatusControl } from "./TicketStatusControl";
import { ChatHeaderProps } from "./types";

export function ChatHeader({
  ticket,
  users,
  typingLabel,
  onAssume,
  isAssuming,
}: ChatHeaderProps) {
  const { user } = useAuth();
  const { timezone } = useReferenceDate();

  const {
    data: categories = [],
    isLoading: isLoadingCategories,
    isError,
  } = useCategories();
  const setCategoryMutation = useSetTicketCategory(ticket.id);
  const [isChoosingCategory, setIsChoosingCategory] = useState(false);

  const responsavel = findById(users, ticket.responsavel_id);
  const solicitante = findById(users, ticket.solicitante_id);

  const isUnassigned = !ticket.responsavel_id;
  const isClosed =
    ticket.status === SlaStatus.CLOSED || ticket.status === SlaStatus.RESOLVED;

  const deadline = formatDateTimeWithTz(ticket.prazo_resolucao, timezone);

  return (
    <div className={styles.header}>
      <div className={styles.titleRow}>
        <div className={styles.titleBlock}>
          <div className={styles.badges}>
            <span className={styles.ticketId}>#TK-{ticket.numero}</span>
            <span className={statusBadge[ticket.status]}>
              {statusLabel[ticket.status]}
            </span>

            {user?.perfil !== UserRole.CLIENT && (
              <span className={priorityBadge[ticket.prioridade]}>
                {priorityLabels[ticket.prioridade]}
              </span>
            )}
          </div>

          <h1 className={styles.title}>{ticket.titulo}</h1>

          {typingLabel && (
            <span className={styles.typingIndicator} role="status">
              {typingLabel}
            </span>
          )}
        </div>

        <div className={styles.actions}>
          {user?.perfil === UserRole.OPERATOR && isUnassigned && !isClosed && (
            <button
              type="button"
              className={styles.assumeButton}
              onClick={onAssume}
              disabled={isAssuming}
            >
              <CheckCircle2 size={16} />
              {isAssuming ? "Assumindo..." : "Assumir chamado"}
            </button>
          )}
        </div>
      </div>

      <TicketStatusControl
        key={`${ticket.id}-${ticket.status}`}
        ticketId={ticket.id}
        status={ticket.status}
      />

      {ticket.categoria_id ? (
        <span className={styles.categoryInfo}>
          <Tag size={14} />
          Categoria:{" "}
          {categories.find((category) => category.id === ticket.categoria_id)
            ?.nome ?? "—"}
        </span>
      ) : (
        user?.perfil === UserRole.OPERATOR && (
          <div className={styles.categoryAction}>
            {isChoosingCategory ? (
              <div className={styles.categoryPicker}>
                <Select.Root
                  ariaLabel="Definir categoria do chamado"
                  disabled={
                    isLoadingCategories ||
                    isError ||
                    setCategoryMutation.isPending
                  }
                  onChange={(categoryId) => {
                    if (!user) return;
                    setCategoryMutation.mutate({
                      categoryId,
                      userId: user.id,
                    });
                  }}
                  placeholder="Selecione uma categoria"
                  value=""
                >
                  <Select.Content
                    options={categories.map((category) => ({
                      label: category.nome,
                      value: category.id,
                    }))}
                  />
                </Select.Root>
                <button
                  type="button"
                  className={styles.cancelCategoryButton}
                  onClick={() => setIsChoosingCategory(false)}
                  disabled={setCategoryMutation.isPending}
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={styles.categoryButton}
                onClick={() => setIsChoosingCategory(true)}
              >
                <Tag size={15} />
                Definir categoria
              </button>
            )}

            {isError && (
              <span className={styles.categoryError} role="alert">
                Não foi possível carregar as categorias.
              </span>
            )}

            {setCategoryMutation.isError && (
              <span className={styles.categoryError} role="alert">
                Não foi possível definir a categoria.
              </span>
            )}
          </div>
        )
      )}

      <div className={styles.info}>
        <span className={styles.infoItem}>
          <Info size={16} />
          ID: {ticket.id.slice(0, 8)}
        </span>
        <span className={styles.infoItem}>
          <Clock size={16} />
          Prazo: {deadline}
        </span>
        <span className={styles.infoItem}>
          <UserIcon size={16} />
          Solicitante: {solicitante?.nome ?? "—"}
        </span>
        <span className={styles.infoItem}>
          <UserIcon size={16} />
          Atendente: {responsavel?.nome ?? "Não atribuído"}
        </span>
      </div>
    </div>
  );
}

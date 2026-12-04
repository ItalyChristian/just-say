"use client";

import { SlaStatus } from "@/entities/sla/sla-status.types";
import { statusLabel } from "@/entities/ticket/ticket-status-map";
import { useUpdateTicketStatus } from "@/entities/ticket/useTickets";
import { UserRole } from "@/entities/user/user-roles.enum";
import { Select } from "@/shared/components/Select";
import { useAuth } from "@/shared/contexts/session.context";
import { btnPrimary } from "@/shared/styles/components/buttons.css";
import { searchInput } from "@/shared/styles/components/input.css";
import { Button } from "@radix-ui/themes";
import { InputText } from "primereact/inputtext";
import { FormEvent, useState } from "react";
import * as styles from "./ticket-status-control.css";
import { TicketStatusControlError } from "./TicketStatusControlError";
import { TicketStatusControlProps } from "./types";

export function TicketStatusControl({
  ticketId,
  status: currentStatus,
}: TicketStatusControlProps) {
  const { user } = useAuth();
  const [status, setStatus] = useState(currentStatus);
  const [reason, setReason] = useState("");
  const mutation = useUpdateTicketStatus(ticketId);

  if (!user || user.perfil === UserRole.CLIENT) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    mutation.mutate(
      {
        status,
        reason: reason.trim(),
        userId: user.id,
        previousStatus: currentStatus,
      },
      { onSuccess: () => setReason("") },
    );
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <span className={styles.label}>Alterar status</span>
      <Select.Root
        ariaLabel="Alterar status"
        onChange={(value) => {
          const selected = Object.values(SlaStatus).find(
            (statusOption) => statusOption === value,
          );
          if (selected) setStatus(selected);
        }}
        value={status}
      >
        <Select.Content
          options={Object.values(SlaStatus).map((value) => ({
            label: statusLabel[value],
            value,
          }))}
        />
      </Select.Root>

      <InputText
        aria-label="Motivo da alteração do status"
        className={searchInput}
        onChange={(event) => setReason(event.target.value)}
        placeholder="Motivo obrigatório"
        value={reason}
      />

      <Button
        className={btnPrimary}
        style={{ padding: "24px 32px" }}
        disabled={
          mutation.isPending || !reason.trim() || status === currentStatus
        }
        type="submit"
      >
        {mutation.isPending ? "Salvando..." : "Salvar"}
      </Button>

      {mutation.isError && <TicketStatusControlError />}
    </form>
  );
}

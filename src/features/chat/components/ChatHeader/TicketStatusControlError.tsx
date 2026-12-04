import { error } from "./ticket-status-control.css";

export const TicketStatusControlError = () => {
  return (
    <span className={error} role="alert">
      Não foi possível atualizar o status. Tente novamente.
    </span>
  );
};

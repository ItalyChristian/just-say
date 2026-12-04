import { page } from "@/features/tickets/components/TicketDetail/ticket-detail.css";
import { LoadingState } from "@/shared/components/LoadingState";

export default function TicketLoading() {
  return (
    <main className={page}>
      <LoadingState size="lg" label="Carregando chamado..." />
    </main>
  );
}

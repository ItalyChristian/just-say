import { backLink } from "@/shared/styles/components/back-link.css";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "./ticket-detail.css";

export const TicketDetailEmptyState = () => {
  return (
    <div className={notFound}>
      <h1>Chamado indisponível</h1>
      <p>O chamado não existe ou não está disponível para este perfil.</p>
      <Link href="/dashboard" className={backLink}>
        <ArrowLeft size={16} />
        Voltar para a Dashboard
      </Link>
      <Link href="/chat" className={backLink}>
        <ArrowLeft size={16} />
        Voltar para a fila
      </Link>
    </div>
  );
};

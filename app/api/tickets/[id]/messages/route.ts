import { Message } from "@/entities/chat/message.types";
import { createMessageRequestSchema } from "@/entities/chat/validations/message.validations";
import { ticketMockDb } from "@/mocks/db/ticket.mock-db";
import { messagesMockDb } from "@/mocks/messages.mock";
import { SlaStatus } from "@/entities/sla/sla-status.types";
import { UserRole } from "@/entities/user/user-roles.enum";
import { userMockDb } from "@/mocks/db/user.mock-db";
import { NextRequest, NextResponse } from "next/server";

interface MessagesRouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: MessagesRouteContext) {
  const { id } = await params;
  if (!ticketMockDb.find(id)) {
    return NextResponse.json({ error: "Chamado não encontrado." }, { status: 404 });
  }
  return NextResponse.json(messagesMockDb.listByTicket(id));
}

export async function POST(request: NextRequest, { params }: MessagesRouteContext) {
  const { id } = await params;
  const ticket = ticketMockDb.find(id);
  if (!ticket) {
    return NextResponse.json({ error: "Chamado não encontrado." }, { status: 404 });
  }

  const parsedBody = createMessageRequestSchema.safeParse(await request.json());
  if (!parsedBody.success) {
    return NextResponse.json(
      { error: parsedBody.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 400 },
    );
  }
  const { content, authorId, type } = parsedBody.data;

  const author = userMockDb
    .list()
    .find((user) => user.id === authorId);
  if (
    ticket.status === SlaStatus.CLOSED &&
    type === "public" &&
    author?.perfil === UserRole.CLIENT
  ) {
    const reopenedTicket = ticketMockDb.updateStatus(
      id,
      SlaStatus.OPEN,
      "Reaberto automaticamente após nova mensagem do cliente.",
      author.id,
    );
    if (!reopenedTicket) {
      return NextResponse.json(
        { error: "Não foi possível reabrir o chamado." },
        { status: 409 },
      );
    }
  }

  const message: Message = {
    id: `msg-${crypto.randomUUID()}`,
    ticket_id: id,
    autor_id: authorId,
    tipo: type,
    conteudo: content,
    criado_em: new Date().toISOString(),
  };
  messagesMockDb.add(message);
  return NextResponse.json(message, { status: 201 });
}

import { ticketMockDb } from "@/mocks/db/ticket.mock-db";
import { categoryMockDb } from "@/mocks/db/category.mock-db";
import { userMockDb } from "@/mocks/db/user.mock-db";
import { messagesMockDb } from "@/mocks/messages.mock";
import { Message } from "@/entities/chat/message.types";
import { createTicketRequestSchema } from "@/entities/ticket/validations/ticket.validations";
import { UserRole } from "@/entities/user/user-roles.enum";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(ticketMockDb.list());
}

export async function POST(request: NextRequest) {
  const parsedBody = createTicketRequestSchema.safeParse(await request.json());
  if (!parsedBody.success) {
    return NextResponse.json(
      { error: parsedBody.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 400 },
    );
  }

  const { title, description, categoryId, requesterId } = parsedBody.data;

  const requester = userMockDb
    .list()
    .find((user) => user.id === requesterId);
  if (!requester || requester.perfil !== UserRole.CLIENT) {
    return NextResponse.json(
      { error: "Somente clientes podem abrir chamados." },
      { status: 403 },
    );
  }

  const category = categoryId
    ? categoryMockDb.list().find((item) => item.id === categoryId)
    : null;
  if (categoryId && !category) {
    return NextResponse.json(
      { error: "Selecione uma categoria válida." },
      { status: 400 },
    );
  }

  const ticket = ticketMockDb.create({
    title,
    description,
    categoryId: category?.id ?? null,
    groupId: category?.grupo_id ?? null,
    requesterId: requester.id,
  });
  const initialMessage: Message = {
    id: `msg-${ticket.id}-1`,
    ticket_id: ticket.id,
    autor_id: ticket.solicitante_id,
    tipo: "public",
    conteudo: ticket.descricao,
    criado_em: ticket.aberto_em,
  };
  messagesMockDb.add(initialMessage);

  return NextResponse.json(ticket, { status: 201 });
}

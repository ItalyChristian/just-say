import { ticketMockDb } from "@/mocks/db/ticket.mock-db";
import { categoryMockDb } from "@/mocks/db/category.mock-db";
import { userMockDb } from "@/mocks/db/user.mock-db";
import { UserRole } from "@/entities/user/user-roles.enum";
import { ticketPatchRequestSchema } from "@/entities/ticket/validations/ticket.validations";
import { NextRequest, NextResponse } from "next/server";

interface TicketRouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: TicketRouteContext) {
  const { id } = await params;
  const ticket = ticketMockDb.find(id);

  if (!ticket) {
    return NextResponse.json({ error: "Chamado não encontrado." }, { status: 404 });
  }

  const parsedBody = ticketPatchRequestSchema.safeParse(await request.json());
  if (!parsedBody.success) {
    return NextResponse.json(
      { error: parsedBody.error.issues[0]?.message ?? "Dados inválidos." },
      { status: 400 },
    );
  }
  const body = parsedBody.data;

  if ("categoryId" in body) {
    if (typeof body.categoryId !== "string") {
      return NextResponse.json(
        { error: "Selecione uma categoria válida." },
        { status: 400 },
      );
    }

    const operator = userMockDb
      .list()
      .find((user) => user.id === body.userId);
    if (!operator || operator.perfil !== UserRole.OPERATOR) {
      return NextResponse.json(
        { error: "Somente consultores podem definir a categoria." },
        { status: 403 },
      );
    }

    const category = categoryMockDb
      .list()
      .find((item) => item.id === body.categoryId);
    if (!category) {
      return NextResponse.json(
        { error: "Selecione uma categoria válida." },
        { status: 400 },
      );
    }

    const categorizedTicket = ticketMockDb.setCategory(
      id,
      category.id,
      category.grupo_id,
      operator.id,
    );
    if (!categorizedTicket) {
      return NextResponse.json(
        { error: "O chamado já possui uma categoria ou não existe." },
        { status: 409 },
      );
    }
    return NextResponse.json(categorizedTicket);
  }

  if ("responsibleId" in body) {
    if (ticket.responsavel_id) {
      return NextResponse.json(
        { error: "O chamado não está disponível para assumir." },
        { status: 409 },
      );
    }

    const assignedTicket = ticketMockDb.assign(id, body.responsibleId);
    if (!assignedTicket) {
      return NextResponse.json(
        { error: "Não foi possível assumir o chamado." },
        { status: 409 },
      );
    }
    return NextResponse.json(assignedTicket);
  }

  const updatedTicket = ticketMockDb.updateStatus(
    id,
    body.status,
    body.reason,
    body.userId,
  );
  if (!updatedTicket) {
    return NextResponse.json(
      { error: "O chamado já está nesse status." },
      { status: 409 },
    );
  }
  return NextResponse.json(updatedTicket);
}

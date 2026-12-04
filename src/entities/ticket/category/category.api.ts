import { http } from "@/shared/lib/http-client.lib";
import { TicketCategory } from "./ticket-category.types";
import { ticketCategorySchema } from "../validations/ticket-category.validations";
import { z } from "zod";

export async function getCategories(): Promise<TicketCategory[]> {
  const categories = await http<unknown>("/categories");
  return z.array(ticketCategorySchema).parse(categories);
}

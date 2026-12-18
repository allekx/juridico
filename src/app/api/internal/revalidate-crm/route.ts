import { NextResponse } from "next/server";
import { revalidateCrmCaches } from "@/lib/crm/cache-tags";
import { revalidateFinancialCaches } from "@/lib/financial/cache-tags";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma/client";

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "REVALIDATE_SECRET nao configurado" },
      { status: 503 }
    );
  }

  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Nao autorizado" }, { status: 401 });
  }

  let officeId = request.headers.get("x-office-id");
  if (!officeId) {
    const slug = process.env.DEFAULT_OFFICE_SLUG;
    const office = slug
      ? await prisma.office.findUnique({ where: { slug }, select: { id: true } })
      : await prisma.office.findFirst({
          where: { isActive: true },
          select: { id: true },
        });
    officeId = office?.id ?? null;
  }

  if (!officeId) {
    return NextResponse.json({ error: "Escritorio nao encontrado" }, { status: 404 });
  }

  revalidateCrmCaches(officeId, ["stats", "kanban-leads", "kanban-board", "history"]);
  revalidateFinancialCaches(officeId);
  revalidatePath("/dashboard/crm");
  revalidatePath("/dashboard/crm/kanban");
  revalidatePath("/dashboard/crm/leads");
  revalidatePath("/dashboard/financeiro");
  revalidatePath("/dashboard/notificacoes");
  revalidatePath("/dashboard", "layout");

  return NextResponse.json({ ok: true, officeId });
}
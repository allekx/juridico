import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma/client";

async function resolvePublicOfficeId(): Promise<string> {
  const slug = process.env.DEFAULT_OFFICE_SLUG;

  if (slug) {
    const office = await prisma.office.findUnique({
      where: { slug, isActive: true },
      select: { id: true },
    });
    if (office) return office.id;
  }

  const office = await prisma.office.findFirst({
    where: { isActive: true },
    select: { id: true },
    orderBy: { createdAt: "asc" },
  });

  if (!office) {
    throw new Error("Nenhum escritório configurado para o site público.");
  }

  return office.id;
}

export async function getPublicOfficeId(): Promise<string> {
  const slug = process.env.DEFAULT_OFFICE_SLUG ?? "gurgel-advogados";

  return unstable_cache(resolvePublicOfficeId, ["public-office-id", slug], {
    revalidate: 600,
    tags: ["public-office"],
  })();
}

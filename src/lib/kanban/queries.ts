import { unstable_cache } from "next/cache";
import { ensureCaseProtocol } from "@/lib/cases/case-protocol";
import { prisma } from "@/lib/prisma/client";
import { KANBAN_COLUMNS } from "@/constants/kanban";
import { kanbanBoardTag } from "@/lib/crm/cache-tags";
import type { LegalKanbanBoardData, KanbanColumnData } from "@/types/kanban";

const KANBAN_SLUGS = KANBAN_COLUMNS.map((col) => col.slug);

async function ensureKanbanStatuses(officeId: string): Promise<void> {
  const existingCount = await prisma.caseStatus.count({
    where: {
      officeId,
      slug: { in: KANBAN_SLUGS },
    },
  });

  if (existingCount >= KANBAN_COLUMNS.length) {
    return;
  }

  await Promise.all(
    KANBAN_COLUMNS.map((col) =>
      prisma.caseStatus.upsert({
        where: {
          officeId_slug: { officeId, slug: col.slug },
        },
        update: {
          name: col.name,
          color: col.color,
          sortOrder: col.sortOrder,
          isDefault: "isDefault" in col ? col.isDefault : false,
          isFinal: col.isFinal,
          isActive: true,
        },
        create: {
          officeId,
          name: col.name,
          slug: col.slug,
          color: col.color,
          sortOrder: col.sortOrder,
          isDefault: "isDefault" in col ? col.isDefault : false,
          isFinal: col.isFinal,
        },
      })
    )
  );
}

async function fetchLegalKanbanBoard(
  officeId: string
): Promise<LegalKanbanBoardData> {
  await ensureKanbanStatuses(officeId);

  const statuses = await prisma.caseStatus.findMany({
    where: {
      officeId,
      isActive: true,
      slug: { in: KANBAN_SLUGS },
    },
    orderBy: { sortOrder: "asc" },
  });

  const statusBySlug = new Map(statuses.map((s) => [s.slug, s]));
  const statusIds = statuses.map((s) => s.id);

  const cases = await prisma.case.findMany({
    where: {
      officeId,
      deletedAt: null,
      statusId: { in: statusIds },
    },
    select: {
      id: true,
      title: true,
      caseNumber: true,
      caseType: true,
      priority: true,
      statusId: true,
      openedAt: true,
      client: { select: { name: true } },
      lawyer: { select: { name: true } },
    },
    orderBy: { updatedAt: "desc" },
  });

  const withoutProtocol = cases.filter((c) => !c.caseNumber?.trim());
  if (withoutProtocol.length > 0) {
    const protocols = await Promise.all(
      withoutProtocol.map((c) =>
        ensureCaseProtocol(c.id).then((caseNumber) => ({
          id: c.id,
          caseNumber,
        }))
      )
    );
    const byId = new Map(protocols.map((p) => [p.id, p.caseNumber]));
    for (const row of cases) {
      const protocol = byId.get(row.id);
      if (protocol) row.caseNumber = protocol;
    }
  }

  const casesByStatus = new Map<string, typeof cases>();
  for (const caseRecord of cases) {
    const bucket = casesByStatus.get(caseRecord.statusId);
    if (bucket) {
      bucket.push(caseRecord);
    } else {
      casesByStatus.set(caseRecord.statusId, [caseRecord]);
    }
  }

  const columns: KanbanColumnData[] = KANBAN_COLUMNS.map((col) => {
    const status = statusBySlug.get(col.slug);
    const statusId = status?.id ?? "";
    const columnCases = casesByStatus.get(statusId) ?? [];

    return {
      id: statusId,
      slug: col.slug,
      name: col.name,
      color: col.color,
      isFinal: col.isFinal,
      cards: columnCases.map((c) => ({
        id: c.id,
        title: c.title,
        caseNumber: c.caseNumber,
        caseType: c.caseType,
        priority: c.priority,
        clientName: c.client.name,
        lawyerName: c.lawyer.name,
        statusId: c.statusId,
        openedAt: c.openedAt.toISOString(),
      })),
    };
  });

  return {
    columns,
    totalCases: cases.length,
  };
}

export function getLegalKanbanBoard(
  officeId: string
): Promise<LegalKanbanBoardData> {
  return unstable_cache(
    () => fetchLegalKanbanBoard(officeId),
    ["legal-kanban-board", officeId],
    { revalidate: 30, tags: [kanbanBoardTag(officeId)] }
  )();
}

export { ensureKanbanStatuses };

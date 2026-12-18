import { unstable_cache } from "next/cache";
import type { CasePriority } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";
import { KANBAN_COLUMNS } from "@/constants/kanban";
import { kanbanBoardTag } from "@/lib/crm/cache-tags";
import type { LegalKanbanBoardData, KanbanColumnData } from "@/types/kanban";

const KANBAN_SLUGS = KANBAN_COLUMNS.map((col) => col.slug);

async function ensureKanbanStatuses(officeId: string): Promise<void> {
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

function emptyBoard(): LegalKanbanBoardData {
  return {
    columns: KANBAN_COLUMNS.map((col) => ({
      id: col.slug,
      slug: col.slug,
      name: col.name,
      color: col.color,
      isFinal: col.isFinal,
      cards: [],
    })),
    totalCases: 0,
  };
}

async function fetchLegalKanbanBoardRead(
  officeId: string
): Promise<LegalKanbanBoardData> {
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

  if (statusIds.length === 0) {
    return emptyBoard();
  }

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
    const statusId = status?.id ?? col.slug;
    const columnCases = status
      ? (casesByStatus.get(status.id) ?? [])
      : [];

    return {
      id: statusId,
      slug: col.slug,
      name: col.name,
      color: col.color,
      isFinal: col.isFinal,
      cards: columnCases.map((c) => ({
        id: c.id,
        title: c.title?.trim() || "Caso sem titulo",
        caseNumber: c.caseNumber?.trim() || null,
        caseType: c.caseType?.trim() || "—",
        priority: (c.priority ?? "MEDIUM") as CasePriority,
        clientName: c.client?.name?.trim() || "—",
        lawyerName: c.lawyer?.name?.trim() || "—",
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

export async function getLegalKanbanBoard(
  officeId: string
): Promise<LegalKanbanBoardData> {
  await ensureKanbanStatuses(officeId);

  try {
    return await unstable_cache(
      () => fetchLegalKanbanBoardRead(officeId),
      ["legal-kanban-board", officeId],
      { revalidate: 30, tags: [kanbanBoardTag(officeId)] }
    )();
  } catch (error) {
    console.error("[getLegalKanbanBoard]", error);
    return emptyBoard();
  }
}

export { ensureKanbanStatuses };
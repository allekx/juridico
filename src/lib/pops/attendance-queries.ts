import type { PopAttendanceStatus } from "@prisma/client";
import { POP_PENDING_CHECKLIST_STATUSES } from "@/constants/pops/checklist-status";
import { prisma } from "@/lib/prisma/client";
import type { PopAreaSlug } from "@/types/pops";

export type PopClientHistoryItem = {
  id: string;
  procedureTitle: string;
  procedureSlug: string;
  areaName: string;
  areaSlug: PopAreaSlug;
  startedAt: Date;
  completedAt: Date | null;
  responsibleName: string;
  status: PopAttendanceStatus;
  pendingChecklistCount: number;
  pendingSummary: string | null;
  versionLabel: string;
};

function summarizePending(labels: string[]): string | null {
  if (labels.length === 0) return null;
  const shown = labels.slice(0, 2);
  const extra = labels.length - shown.length;
  const base = shown.join(", ");
  return extra > 0 ? `${base} +${extra}` : base;
}

export async function countPopAttendancesForClient(
  officeId: string,
  clientId: string
): Promise<number> {
  return prisma.popAttendance.count({
    where: { officeId, clientId },
  });
}

export async function getPopClientHistory(
  officeId: string,
  clientId: string
): Promise<PopClientHistoryItem[]> {
  const rows = await prisma.popAttendance.findMany({
    where: { officeId, clientId },
    orderBy: { startedAt: "desc" },
    include: {
      user: { select: { name: true } },
      checklistStatus: {
        include: { checklistItem: { select: { title: true } } },
      },
      popVersion: {
        select: {
          version: true,
          pop: {
            select: {
              title: true,
              slug: true,
              category: {
                select: {
                  area: { select: { name: true, slug: true } },
                },
              },
            },
          },
        },
      },
    },
  });

  return rows.map((row) => {
    const pendingItems = row.checklistStatus.filter((c) =>
      POP_PENDING_CHECKLIST_STATUSES.includes(c.status)
    );
    const pendingLabels = pendingItems.map(
      (c) => c.checklistItem?.title ?? c.customLabel ?? "Item"
    );

    return {
      id: row.id,
      procedureTitle: row.popVersion.pop.title,
      procedureSlug: row.popVersion.pop.slug,
      areaName: row.popVersion.pop.category.area.name,
      areaSlug: row.popVersion.pop.category.area.slug as PopAreaSlug,
      startedAt: row.startedAt,
      completedAt: row.completedAt,
      responsibleName: row.user.name,
      status: row.status,
      pendingChecklistCount: pendingItems.length,
      pendingSummary: summarizePending(pendingLabels),
      versionLabel: row.popVersion.version,
    };
  });
}

export type PopHubAnalytics = {
  totalAttendances: number;
  inProgress: number;
  completed: number;
  archived: number;
  byArea: { slug: string; name: string; count: number }[];
  topProcedures: {
    popId: string;
    title: string;
    slug: string;
    areaSlug: string;
    count: number;
  }[];
};

export async function getPopHubAnalytics(
  officeId: string
): Promise<PopHubAnalytics> {
  const [totalAttendances, inProgress, completed, archived, attendances] =
    await Promise.all([
      prisma.popAttendance.count({ where: { officeId } }),
      prisma.popAttendance.count({
        where: { officeId, status: "IN_PROGRESS" },
      }),
      prisma.popAttendance.count({
        where: { officeId, status: "COMPLETED" },
      }),
      prisma.popAttendance.count({
        where: { officeId, status: "ARCHIVED" },
      }),
      prisma.popAttendance.findMany({
        where: { officeId },
        select: {
          popVersion: {
            select: {
              popId: true,
              pop: {
                select: {
                  id: true,
                  title: true,
                  slug: true,
                  category: {
                    select: {
                      area: { select: { slug: true, name: true } },
                    },
                  },
                },
              },
            },
          },
        },
      }),
    ]);

  const areaMap = new Map<string, { slug: string; name: string; count: number }>();
  const procMap = new Map<
    string,
    {
      popId: string;
      title: string;
      slug: string;
      areaSlug: string;
      count: number;
    }
  >();

  for (const row of attendances) {
    const pop = row.popVersion.pop;
    const area = pop.category.area;
    const areaKey = area.slug;
    const areaEntry = areaMap.get(areaKey) ?? {
      slug: area.slug,
      name: area.name,
      count: 0,
    };
    areaEntry.count += 1;
    areaMap.set(areaKey, areaEntry);

    const procEntry = procMap.get(pop.id) ?? {
      popId: pop.id,
      title: pop.title,
      slug: pop.slug,
      areaSlug: area.slug,
      count: 0,
    };
    procEntry.count += 1;
    procMap.set(pop.id, procEntry);
  }

  const byArea = [...areaMap.values()].sort((a, b) => b.count - a.count);
  const topProcedures = [...procMap.values()]
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return {
    totalAttendances,
    inProgress,
    completed,
    archived,
    byArea,
    topProcedures,
  };
}

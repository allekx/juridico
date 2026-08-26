import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma/client";
import { getPublicOfficeId } from "@/lib/blog/office";
import { AREA_TO_SPECIALTY } from "@/constants/triage-questions";
import {
  PRACTICE_AREA_SLUGS,
  PRACTICE_AREAS_DATA,
} from "@/constants/practice-areas";
import type { PracticeAreaSlug } from "@/constants/practice-areas";
import type { TriageLawyerOption } from "@/types/triage";

type LawyerRow = {
  id: string;
  specialty: string | null;
  oabNumber: string;
  oabState: string;
  bio: string | null;
  isPartner: boolean;
  user: { name: string };
};

async function fetchPublicTriageLawyers(
  officeId: string
): Promise<LawyerRow[]> {
  return prisma.lawyer.findMany({
    where: {
      officeId,
      isPublic: true,
      deletedAt: null,
      user: { isActive: true, deletedAt: null },
    },
    select: {
      id: true,
      specialty: true,
      oabNumber: true,
      oabState: true,
      bio: true,
      isPartner: true,
      user: { select: { name: true } },
    },
    orderBy: [{ isPartner: "desc" }, { displayOrder: "asc" }],
  });
}

function getCachedPublicTriageLawyers(officeId: string) {
  return unstable_cache(
    () => fetchPublicTriageLawyers(officeId),
    ["triage-lawyers", officeId],
    { revalidate: 300, tags: [`triage-lawyers-${officeId}`] }
  )();
}

function mapLawyer(l: LawyerRow): TriageLawyerOption {
  return {
    id: l.id,
    name: l.user.name,
    specialty: l.specialty,
    oabNumber: l.oabNumber,
    oabState: l.oabState,
    bio: l.bio,
    isPartner: l.isPartner,
  };
}

function filterLawyersForArea(
  lawyers: LawyerRow[],
  practiceAreaSlug: PracticeAreaSlug
): TriageLawyerOption[] {
  const keywords = AREA_TO_SPECIALTY[practiceAreaSlug] ?? [];

  const filtered = lawyers.filter((lawyer) => {
    if (!lawyer.specialty) return true;
    const spec = lawyer.specialty.toLowerCase();
    return keywords.some((kw) => spec.includes(kw.toLowerCase()));
  });

  const list = filtered.length > 0 ? filtered : lawyers;
  return list.map(mapLawyer);
}

export async function getLawyersByAreaForTriage(): Promise<
  Record<PracticeAreaSlug, TriageLawyerOption[]>
> {
  const officeId = await getPublicOfficeId();

  return unstable_cache(
    async () => {
      const lawyers = await fetchPublicTriageLawyers(officeId);

      const result = {} as Record<PracticeAreaSlug, TriageLawyerOption[]>;
      for (const slug of PRACTICE_AREA_SLUGS) {
        result[slug] = filterLawyersForArea(lawyers, slug);
      }
      return result;
    },
    ["triage-lawyers-by-area", officeId],
    { revalidate: 300, tags: [`triage-lawyers-${officeId}`] }
  )();
}

export async function getLawyersForTriage(
  practiceAreaSlug: PracticeAreaSlug
): Promise<TriageLawyerOption[]> {
  const byArea = await getLawyersByAreaForTriage();
  return byArea[practiceAreaSlug] ?? [];
}

export function getAreaTitle(slug: PracticeAreaSlug): string {
  return PRACTICE_AREAS_DATA[slug]?.title ?? slug;
}

export async function getTriageSession(id: string) {
  const officeId = await getPublicOfficeId();
  return prisma.triageSession.findFirst({
    where: { id, officeId },
    include: {
      answers: true,
      documents: true,
      lawyer: { include: { user: { select: { name: true } } } },
    },
  });
}

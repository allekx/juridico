import type { PracticeAreaSlug } from "@/constants/practice-areas";

export type PopAreaSlug = PracticeAreaSlug;

export interface PopProcedureDefinition {
  slug: string;
  title: string;
  description: string;
  stepCount: number;
  /** Minutos estimados; omitir se nao configurado. */
  estimatedMinutes?: number;
}

export interface PopCategoryDefinition {
  slug: PopAreaSlug;
  title: string;
  shortTitle: string;
  description: string;
  procedures: PopProcedureDefinition[];
}

export type PopProcedureRef = {
  areaSlug: PopAreaSlug;
  procedureSlug: string;
};
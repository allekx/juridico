import { AlertTriangle } from "lucide-react";
import { POP_REVIEW_STATUS_LABELS } from "@/types/pop-content";
import type { PopFlowMeta } from "@/types/pop-flow";

export function PopContentValidationBanner({ meta }: { meta: PopFlowMeta }) {
  const needsBanner =
    meta.reviewStatus === "NEEDS_VALIDATION" || meta.reviewStatus === "IN_REVIEW";

  if (!needsBanner) return null;

  return (
    <div
      className="flex gap-3 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-950 dark:text-amber-100"
      role="status"
    >
      <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" aria-hidden />
      <div className="space-y-1">
        <p className="font-medium">
          {POP_REVIEW_STATUS_LABELS[meta.reviewStatus]}
        </p>
        <p className="text-amber-900/90 dark:text-amber-50/90">
          Este roteiro e modelo editavel (v{meta.version}, atualizado em{" "}
          {meta.updatedAt}). Valide com o profissional responsavel antes do uso
          definitivo. Nao constitui parecer juridico.
        </p>
        {meta.reviewedByLabel ? (
          <p className="text-xs opacity-80">Revisor: {meta.reviewedByLabel}</p>
        ) : null}
      </div>
    </div>
  );
}
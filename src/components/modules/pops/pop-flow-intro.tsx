import type { PopFlowMeta } from "@/types/pop-flow";

export function PopFlowIntro({ meta }: { meta: PopFlowMeta }) {
  return (
    <div className="space-y-4 rounded-lg border border-border/80 bg-card p-5 text-sm">
      <div>
        <h3 className="font-semibold text-foreground">Objetivo do atendimento</h3>
        <p className="mt-1 text-muted-foreground">{meta.objective}</p>
      </div>
      <div>
        <h3 className="font-semibold text-foreground">Informacoes relevantes</h3>
        <p className="mt-1 text-muted-foreground">{meta.relevantInfo}</p>
      </div>
      {meta.attentionPoints.length > 0 ? (
        <div>
          <h3 className="font-semibold text-foreground">Pontos de atencao</h3>
          <ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground">
            {meta.attentionPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {meta.legalReferences && meta.legalReferences.length > 0 ? (
        <div>
          <h3 className="font-semibold text-foreground">Referencias cadastradas</h3>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            {meta.legalReferences.map((ref) => (
              <li key={ref.label}>
                {ref.label}
                {ref.citation ? ` (${ref.citation})` : ""}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
import type { PopAreaSlug } from "@/types/pops";
import type { PopProcedureSeed } from "@/types/pop-content";
import type { PopFlowDefinition, PopStepDefinition } from "@/types/pop-flow";

const CLIENT_FIELDS: PopStepDefinition = {
  id: "cliente",
  title: "Identificacao do cliente",
  subtitle: "Dados pessoais e contato",
  kind: "client",
  fields: [
    { key: "client_nome", label: "Nome completo", type: "text", required: true },
    { key: "client_cpf", label: "CPF/CNPJ", type: "text" },
    { key: "client_email", label: "E-mail", type: "text" },
    { key: "client_telefone", label: "Telefone/WhatsApp", type: "text" },
    { key: "client_cidade", label: "Cidade/UF", type: "text" },
    {
      key: "client_obs_contato",
      label: "Observacoes de contato",
      type: "textarea",
      placeholder: "Melhor horario, canal preferencial...",
    },
  ],
};

export function buildFlowFromSeed(
  areaSlug: PopAreaSlug,
  procedureSlug: string,
  procedureTitle: string,
  seed: PopProcedureSeed
): PopFlowDefinition {
  const steps: PopStepDefinition[] = [
    CLIENT_FIELDS,
    {
      id: "principais",
      title: "Perguntas principais",
      subtitle: procedureTitle,
      kind: "fields",
      fields: seed.mainQuestions,
    },
    {
      id: "complementares",
      title: "Perguntas complementares",
      kind: "fields",
      fields: seed.complementQuestions,
    },
    {
      id: "condicionais",
      title: "Perguntas condicionais",
      subtitle: "Conforme respostas anteriores",
      kind: "fields",
      fields: seed.conditionalQuestions,
    },
    {
      id: "documentacao",
      title: "Checklist documental",
      kind: "checklist",
    },
    {
      id: "observacoes",
      title: "Observacoes profissionais",
      subtitle: "Pontos de atencao registrados no roteiro",
      kind: "fields",
      fields: [
        {
          key: "observacoes_atendimento",
          label: seed.observationLabel ?? "Anotacoes do profissional",
          type: "note",
          placeholder: "Particularidades do caso, orientacoes internas...",
        },
        {
          key: "proximos_passos_internos",
          label: "Proximos passos (equipe)",
          type: "textarea",
        },
      ],
    },
    {
      id: "revisao",
      title: "Revisao final",
      kind: "review",
    },
  ];

  return {
    version: 1,
    areaSlug,
    procedureSlug,
    meta: {
      version: seed.meta.version,
      updatedAt: seed.meta.updatedAt,
      reviewStatus: seed.meta.reviewStatus,
      reviewedByLabel: seed.meta.reviewedBy,
      legalReferences: seed.meta.legalReferences,
      objective: seed.objective,
      relevantInfo: seed.relevantInfo,
      attentionPoints: seed.attentionPoints,
    },
    steps,
    checklistTemplates: seed.checklist.map((c) => ({
      catalogKey: c.catalogKey,
      label: c.label,
      description: c.description,
      tier: c.tier,
    })),
  };
}
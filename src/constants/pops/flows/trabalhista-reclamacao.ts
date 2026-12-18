import type { PopFlowDefinition } from "@/types/pop-flow";
import { buildDefaultPopFlow } from "@/constants/pops/flows/default-flow";

/** Exemplo com perguntas condicionais (configuravel em arquivo de fluxo). */
export function reclamacaoTrabalhistaFlow(): PopFlowDefinition {
  const base = buildDefaultPopFlow(
    "trabalhista",
    "reclamacao-trabalhista",
    "Reclamacao trabalhista"
  );

  const complementar = base.steps.find((s) => s.id === "complementar");
  if (complementar) {
    complementar.fields = [
      {
        key: "vinculo_registrado",
        label: "O cliente possui vinculo empregaticio registrado?",
        type: "yes_no",
        required: true,
      },
      {
        key: "periodo_trabalho",
        label: "Periodo de trabalho",
        type: "text",
        placeholder: "Ex.: 03/2020 a 11/2025",
        showWhen: { field: "vinculo_registrado", op: "eq", value: "sim" },
      },
      {
        key: "nome_empresa",
        label: "Nome da empresa",
        type: "text",
        showWhen: { field: "vinculo_registrado", op: "eq", value: "sim" },
      },
      {
        key: "possui_ctps_holerite",
        label: "Possui CTPS anotada e holerites?",
        type: "yes_no",
        showWhen: { field: "vinculo_registrado", op: "eq", value: "sim" },
      },
      {
        key: "vinculo_sem_registro",
        label: "Como comprova o vinculo sem registro?",
        type: "textarea",
        showWhen: { field: "vinculo_registrado", op: "eq", value: "nao" },
      },
      {
        key: "trabalho_informal_detalhe",
        label: "Descricao da prestacao de servico ou informalidade",
        type: "textarea",
        showWhen: { field: "vinculo_registrado", op: "eq", value: "nao" },
      },
      {
        key: "verbas_pretendidas",
        label: "Verbas pretendidas",
        type: "multi_select",
        options: [
          { value: "rescisao", label: "Verbas rescisorias" },
          { value: "horas_extras", label: "Horas extras" },
          { value: "insalubridade", label: "Insalubridade" },
          { value: "periculosidade", label: "Periculosidade" },
          { value: "dano_moral", label: "Danos morais" },
          { value: "fgts", label: "FGTS" },
        ],
      },
    ];
  }

  base.checklistTemplates = [
    ...(base.checklistTemplates ?? []),
    {
      catalogKey: "registro_ponto",
      label: "Registro de ponto ou controle de jornada",
    },
  ];

  return base;
}
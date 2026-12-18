import type { PopAreaSlug } from "@/types/pops";
import type {
  PopChecklistTemplate,
  PopFlowDefinition,
  PopStepDefinition,
} from "@/types/pop-flow";

const AREA_CHECKLIST: Record<PopAreaSlug, PopChecklistTemplate[]> = {
  previdenciario: [
    { catalogKey: "doc_rg_cpf", label: "RG e CPF", description: "Documentos de identificacao." },
    { catalogKey: "cnis", label: "CNIS / extrato previdenciario", description: "Historico de contribuicoes." },
    { catalogKey: "comprovante_residencia", label: "Comprovante de residencia" },
    { catalogKey: "ctps", label: "CTPS ou contratos de trabalho", description: "Quando houver vinculo laboral." },
    { catalogKey: "laudos_medicos", label: "Laudos e exames medicos", description: "Se aplicavel ao beneficio." },
  ],
  criminal: [
    { catalogKey: "doc_rg_cpf", label: "RG e CPF do assistido" },
    { catalogKey: "mandado_prisao", label: "Mandado ou auto de prisao", description: "Se ja houver ato coercitivo." },
    { catalogKey: "boletim_ocorrencia", label: "Boletim de ocorrencia ou inquerito" },
    { catalogKey: "procuracao", label: "Procuracao ou termo de representacao" },
  ],
  familia: [
    { catalogKey: "doc_rg_cpf", label: "RG e CPF das partes" },
    { catalogKey: "certidao_casamento", label: "Certidao de casamento ou nascimento" },
    { catalogKey: "comprovante_renda", label: "Comprovantes de renda", description: "Para alimentos e guarda." },
    { catalogKey: "comprovante_residencia", label: "Comprovante de residencia" },
  ],
  trabalhista: [
    { catalogKey: "ctps", label: "CTPS e contrato de trabalho" },
    { catalogKey: "holerites", label: "Holerites e comprovantes de pagamento" },
    { catalogKey: "trct", label: "TRCT e termos rescisorios" },
    { catalogKey: "comunicacoes_empresa", label: "E-mails e comunicacoes com a empresa" },
    { catalogKey: "atestados_acidente", label: "CAT e atestados", description: "Acidente ou doenca ocupacional." },
  ],
};

function baseSteps(procedureTitle: string): PopStepDefinition[] {
  return [
    {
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
          placeholder: "Melhor horario, preferencia de canal...",
        },
      ],
    },
    {
      id: "entendimento",
      title: "Entendimento do caso",
      subtitle: procedureTitle,
      kind: "fields",
      fields: [
        {
          key: "objetivo_cliente",
          label: "Qual o objetivo principal do cliente?",
          type: "textarea",
          required: true,
        },
        {
          key: "resumo_fatos",
          label: "Resumo dos fatos narrados",
          type: "textarea",
          required: true,
        },
        {
          key: "urgencia",
          label: "Ha prazo ou urgencia?",
          type: "yes_no",
          required: true,
        },
        {
          key: "urgencia_detalhe",
          label: "Descreva o prazo ou audiencia",
          type: "textarea",
          showWhen: { field: "urgencia", op: "eq", value: "sim" },
        },
      ],
    },
    {
      id: "historico",
      title: "Historico e acontecimentos",
      kind: "fields",
      fields: [
        { key: "datas_relevantes", label: "Datas importantes", type: "textarea" },
        {
          key: "partes_envolvidas",
          label: "Outras pessoas ou empresas envolvidas",
          type: "textarea",
        },
        {
          key: "andamento_atual",
          label: "Andamento atual (processo, beneficio, inquerito...)",
          type: "textarea",
        },
      ],
    },
    {
      id: "complementar",
      title: "Informacoes complementares",
      subtitle: "Perguntas adicionais conforme o caso",
      kind: "fields",
      fields: [
        {
          key: "possui_documentacao",
          label: "O cliente ja possui documentacao reunida?",
          type: "yes_no",
        },
        {
          key: "doc_faltante",
          label: "Quais documentos ainda faltam?",
          type: "textarea",
          showWhen: { field: "possui_documentacao", op: "eq", value: "nao" },
        },
        {
          key: "tentativa_administrativa",
          label: "Ja houve tentativa administrativa (INSS, empresa, delegacia)?",
          type: "yes_no",
        },
        {
          key: "tentativa_administrativa_detalhe",
          label: "Descreva o que foi feito e o resultado",
          type: "textarea",
          showWhen: { field: "tentativa_administrativa", op: "eq", value: "sim" },
        },
      ],
    },
    {
      id: "documentacao",
      title: "Documentacao",
      subtitle: "Checklist do procedimento",
      kind: "checklist",
    },
    {
      id: "observacoes",
      title: "Observacoes profissionais",
      kind: "fields",
      fields: [
        {
          key: "pontos_atencao",
          label: "Pontos de atencao",
          type: "note",
          placeholder: "Riscos, inconsistencias, orientacoes internas...",
        },
        {
          key: "proximos_passos",
          label: "Proximos passos sugeridos",
          type: "textarea",
        },
      ],
    },
    {
      id: "revisao",
      title: "Revisao do atendimento",
      kind: "review",
    },
  ];
}

export function buildDefaultPopFlow(
  areaSlug: PopAreaSlug,
  procedureSlug: string,
  procedureTitle: string
): PopFlowDefinition {
  return {
    version: 1,
    areaSlug,
    procedureSlug,
    checklistTemplates: AREA_CHECKLIST[areaSlug] ?? [],
    steps: baseSteps(procedureTitle),
  };
}
import {
  CRIMINAL_CONDUCT_NOTE,
  VALIDATION_DISCLAIMER,
  baseMeta,
} from "@/constants/pops/content/content-meta";
import { area, txt, yn } from "@/constants/pops/content/field-helpers";
import type { PopProcedureSeed } from "@/types/pop-content";

const criminalMeta = (): PopProcedureSeed["meta"] => baseMeta();

const conductPoints = [
  CRIMINAL_CONDUCT_NOTE,
  "Registrar apenas fatos relatados e documentos disponiveis; nao antecipar estrategia sem analise completa.",
  "Prazos e providencias dependem da fase processual e devem ser confirmados nos autos.",
];

function crimBase(
  objective: string,
  main: PopProcedureSeed["mainQuestions"],
  checklist: PopProcedureSeed["checklist"]
): PopProcedureSeed {
  return {
    meta: criminalMeta(),
    objective,
    relevantInfo: VALIDATION_DISCLAIMER,
    attentionPoints: conductPoints,
    mainQuestions: main,
    complementQuestions: [
      area("fase_processual", "Fase atual (inquerito, denuncia, instrucao, sentenca, execucao)", {
        required: true,
      }),
      yn("advogado_anterior", "Ja possui defesa tecnica anterior?", { required: true }),
      area("autorias_outras_partes", "Outras partes ou testemunhas citadas pelo cliente"),
    ],
    conditionalQuestions: [
      area("detalhe_fase", "Detalhes da fase e proximos atos conhecidos pelo cliente", {
        showWhen: { field: "fase_processual", op: "truthy" },
      }),
      txt("numero_processo", "Numero do processo ou inquerito, se souber"),
    ],
    checklist,
    observationLabel: "Observacoes da defesa (uso interno)",
  };
}

const SEEDS: Record<string, PopProcedureSeed> = {
  "atendimento-flagrante": crimBase(
    "Organizar dados imediatos de atendimento em flagrante e documentos disponiveis no momento.",
    [
      area("local_situacao", "Onde o cliente se encontra e situacao atual", { required: true }),
      area("fatos_flagrante", "Fatos relatados sobre a abordagem", { required: true }),
      yn("contato_familia", "Familia ou terceiros ja foram avisados?", { required: true }),
    ],
    [
      { catalogKey: "auto_prisao", label: "Auto de prisao ou boletim", tier: "essential" },
      { catalogKey: "doc_assistido", label: "Documento de identidade do assistido", tier: "essential" },
    ]
  ),
  "acompanhamento-inquerito": crimBase(
    "Mapear andamento do inquerito policial e materiais que o cliente conhece.",
    [
      area("crime_imputado", "Imputacao ou fatos investigados (relato)", { required: true }),
      area("diligencias_conhecidas", "Intimacoes, depoimentos ou diligencias ja ocorridas"),
      yn("ja_prestou_depoimento", "Cliente ja prestou depoimento?", { required: true }),
    ],
    [
      { catalogKey: "boletim_inquerito", label: "BO ou extrato do inquerito", tier: "recommended" },
      { catalogKey: "intimacoes", label: "Intimacoes ou mandados recebidos", tier: "contextual" },
    ]
  ),
  "defesa-processo-criminal": crimBase(
    "Levantar acusacao, teses pretendidas e provas conhecidas para defesa em processo criminal.",
    [
      area("resumo_acusacao", "Resumo da acusacao conforme relato do cliente", { required: true }),
      area("provas_disponiveis", "Provas que o cliente menciona possuir ou conhecer"),
      yn("audiencia_marcada", "Ha audiencia ou prazo conhecido?", { required: true }),
    ],
    [
      { catalogKey: "autos_copia", label: "Copia ou resumo dos autos", tier: "recommended" },
      { catalogKey: "procuracao_defesa", label: "Procuracao", tier: "essential" },
    ]
  ),
  "audiencia-custodia": crimBase(
    "Preparar informacoes para audiencia de custodia com base nos fatos e documentos atuais.",
    [
      area("motivo_prisao", "Motivo da prisao relatado", { required: true }),
      area("condicoes_pessoais", "Condicoes pessoais, trabalho, residencia fixa", { required: true }),
      yn("reincidencia_relato", "Cliente menciona antecedentes?", { required: true }),
    ],
    [
      { catalogKey: "auto_prisao_custodia", label: "Auto de prisao em flagrante", tier: "essential" },
    ]
  ),
  "liberdade-provisoria": crimBase(
    "Organizar fundamentos faticos e documentos para pedido de liberdade provisoria.",
    [
      area("fundamentos_faticos", "Fatos favoraveis relatados pelo cliente", { required: true }),
      area("endereco_trabalho", "Endereco, trabalho, vinculos familiares"),
      yn("medidas_alternativas", "Tornos ou medidas cautelares ja discutidos?", { required: true }),
    ],
    [
      { catalogKey: "comprovante_residencia_crim", label: "Comprovante de residencia", tier: "recommended" },
      { catalogKey: "comprovante_trabalho", label: "Comprovante de trabalho ou estudo", tier: "contextual" },
    ]
  ),
  "habeas-corpus": crimBase(
    "Identificar constrangimento ilegal relatado e dados minimos para analise de habeas corpus.",
    [
      area("constrangimento", "Descricao do constrangimento ilegal alegado", { required: true }),
      txt("autoridade_coacao", "Autoridade ou unidade responsavel (se conhecida)"),
      yn("urgencia_hc", "Ha risco imediato ou urgencia?", { required: true }),
    ],
    [
      { catalogKey: "doc_prisao_hc", label: "Mandado, auto ou certidao da prisao", tier: "essential" },
    ]
  ),
  "defesa-audiencia": crimBase(
    "Preparar oitiva, acareação ou instrucao com base na versao do cliente e autos conhecidos.",
    [
      area("tipo_audiencia", "Tipo de audiencia (instrucao, admonicao, etc.)", { required: true }),
      area("pontos_oitiva", "Pontos que o cliente deseja esclarecer", { required: true }),
      yn("testemunhas_arroladas", "Ha testemunhas arroladas?", { required: true }),
    ],
    [{ catalogKey: "intimacao_audiencia", label: "Intimacao da audiencia", tier: "essential" }]
  ),
  "acompanhamento-execucao-penal": crimBase(
    "Mapear fase da execucao, beneficios pretendidos e historico carcerario informado.",
    [
      txt("pena_imposta", "Pena imposta (se o cliente informar)"),
      area("tempo_cumprido", "Tempo de cumprimento relatado", { required: true }),
      area("pedidos_execucao", "Progressao, livramento, remicao ou outros pedidos"),
    ],
    [
      { catalogKey: "certidao_execucao", label: "Certidao de objecto ou guia de execucao", tier: "recommended" },
    ]
  ),
  "revisao-criminal": crimBase(
    "Coletar novas provas ou argumentos relatados para analise de revisao criminal.",
    [
      area("decisao_revisar", "Decisao ou condenacao que se pretende revisar", { required: true }),
      area("novos_elementos", "Novos fatos ou provas alegados", { required: true }),
      yn("prazo_conhecido", "Cliente menciona prazo ja decorrido ou em curso?", { required: true }),
    ],
    [
      { catalogKey: "sentenca_transitada", label: "Sentenca ou acordao", tier: "essential" },
      { catalogKey: "provas_novas", label: "Documentos de prova nova", tier: "contextual" },
    ]
  ),
};

export function getCriminalSeed(slug: string): PopProcedureSeed | undefined {
  return SEEDS[slug];
}
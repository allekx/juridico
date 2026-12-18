import { VALIDATION_DISCLAIMER, baseMeta } from "@/constants/pops/content/content-meta";
import { area, txt, yn } from "@/constants/pops/content/field-helpers";
import type { PopProcedureSeed } from "@/types/pop-content";

function trabBase(
  objective: string,
  main: PopProcedureSeed["mainQuestions"],
  checklist: PopProcedureSeed["checklist"],
  conditional: PopProcedureSeed["conditionalQuestions"] = []
): PopProcedureSeed {
  return {
    meta: baseMeta(),
    objective,
    relevantInfo: VALIDATION_DISCLAIMER,
    attentionPoints: [
      "Confirmar datas de admissao e desligamento com documentos quando existirem.",
      "Jornada e pagamentos devem ser confrontados com controles de ponto e holerites.",
      "Nao garantir valor da causa, successo ou quantificacao de verbas neste roteiro.",
    ],
    mainQuestions: main,
    complementQuestions: [
      txt("empresa_nome", "Nome da empresa ou empregador", { required: true }),
      area("funcao_atividades", "Funcao exercida e principais atividades", { required: true }),
      area("remuneracao_relato", "Salario e beneficios relatados", { required: true }),
      yn("controle_jornada", "Havia controle de jornada ou banco de horas?", { required: true }),
    ],
    conditionalQuestions: [
      area("detalhe_jornada", "Horarios e frequencia de horas extras (relato)", {
        showWhen: { field: "controle_jornada", op: "eq", value: "sim" },
      }),
      ...conditional,
    ],
    checklist: [
      { catalogKey: "ctps", label: "CTPS", tier: "essential" },
      { catalogKey: "holerites", label: "Holerites recentes", tier: "recommended" },
      ...checklist,
    ],
  };
}

const vinculoCondicional: PopProcedureSeed["conditionalQuestions"] = [
  yn("vinculo_registrado", "Vinculo empregaticio registrado na CTPS?", { required: true }),
  txt("admissao", "Data de admissao", {
    showWhen: { field: "vinculo_registrado", op: "eq", value: "sim" },
  }),
  txt("desligamento", "Data de desligamento ou situacao atual", {
    showWhen: { field: "vinculo_registrado", op: "eq", value: "sim" },
  }),
  area("prova_vinculo_informal", "Como o cliente comprova trabalho sem registro", {
    showWhen: { field: "vinculo_registrado", op: "eq", value: "nao" },
  }),
];

const SEEDS: Record<string, PopProcedureSeed> = {
  "reclamacao-trabalhista": trabBase(
    "Organizar fatos, verbas pretendidas e documentos para analise de reclamacao trabalhista.",
    [
      area("motivo_reclamacao", "Motivo principal da reclamacao", { required: true }),
      yn("vinculo_registrado", "Vinculo registrado na CTPS?", { required: true }),
      area("verbas_pretendidas", "Verbas ou pedidos que o cliente menciona", { required: true }),
    ],
    [
      { catalogKey: "trct", label: "TRCT e termos rescisorios", tier: "contextual" },
      { catalogKey: "ponto", label: "Cartao de ponto ou registros de jornada", tier: "contextual" },
    ],
    [
      ...vinculoCondicional.filter((f) => f.key !== "vinculo_registrado"),
      yn("possui_ctps_holerite", "Possui CTPS anotada e holerites?", {
        showWhen: { field: "vinculo_registrado", op: "eq", value: "sim" },
      }),
    ]
  ),
  "verbas-rescisorias": trabBase(
    "Levantar forma de desligamento e pagamentos rescisorios relatados.",
    [
      area("tipo_desligamento", "Demissao, pedido de demissao, acerto ou outro", { required: true }),
      yn("recebeu_trct", "Recebeu TRCT e guias?", { required: true }),
      area("verbas_em_aberto", "Quais verbas o cliente entende faltar"),
    ],
    [{ catalogKey: "trct", label: "TRCT e recibo de pagamento", tier: "essential" }],
    vinculoCondicional
  ),
  "rescisao-indireta": trabBase(
    "Mapear faltas graves do empregador alegadas pelo empregado.",
    [
      area("fatos_rescisao_indireta", "Fatores que motivam o pedido", { required: true }),
      yn("ainda_trabalhando", "Cliente ainda esta trabalhando?", { required: true }),
    ],
    [{ catalogKey: "provas_empregador", label: "Comunicacoes e provas das faltas", tier: "recommended" }],
    vinculoCondicional
  ),
  "reconhecimento-vinculo": trabBase(
    "Coletar elementos de subordinacao e habitualidade para reconhecimento de vinculo.",
    [
      area("rotina_trabalho", "Rotina, ordens e controle do empregador", { required: true }),
      txt("periodo_prestacao", "Periodo em que prestou servicos", { required: true }),
      yn("pagamento_mensal", "Recebia pagamento mensal ou por producao?", { required: true }),
    ],
    [{ catalogKey: "comprovantes_pagamento", label: "PIX, recibos ou mensagens de pagamento", tier: "essential" }]
  ),
  "horas-extras": trabBase(
    "Registrar jornada contratada e extras relatadas.",
    [
      txt("jornada_contratual", "Jornada contratual informada"),
      area("extras_relato", "Frequencia e quantidade de horas extras", { required: true }),
    ],
    [{ catalogKey: "ponto", label: "Controle de jornada", tier: "recommended" }],
    vinculoCondicional
  ),
  "adicional-insalubridade": trabBase(
    "Identificar agentes insalubres e ambiente de trabalho.",
    [
      area("agentes_insalubres", "Agentes ou ambientes relatados", { required: true }),
      yn("epi_fornecido", "Empresa fornecia EPI?", { required: true }),
    ],
    [{ catalogKey: "ppp_laudos", label: "PPP ou laudos ambientais", tier: "contextual" }],
    vinculoCondicional
  ),
  "adicional-periculosidade": trabBase(
    "Registrar atividade periculosa e exposicao relatada.",
    [
      area("atividade_periculosa", "Descricao da atividade de risco", { required: true }),
      yn("pagamento_periculosidade", "Houve pagamento do adicional?", { required: true }),
    ],
    [{ catalogKey: "laudos_periculosidade", label: "Laudos ou PPP", tier: "contextual" }],
    vinculoCondicional
  ),
  "assedio-moral": trabBase(
    "Documentar condutas repetidas e impactos relatados pelo trabalhador.",
    [
      area("condutas_assedio", "Descricao das condutas sofridas", { required: true }),
      yn("denuncia_interna", "Houve denuncia ao RH ou sindicato?", { required: true }),
      area("testemunhas_assedio", "Testemunhas mencionadas"),
    ],
    [{ catalogKey: "provas_assedio", label: "E-mails, mensagens ou laudos medicos", tier: "recommended" }],
    vinculoCondicional
  ),
  "acidente-trabalho": trabBase(
    "Registrar acidente, sequelas e afastamentos.",
    [
      area("descricao_acidente_trab", "Como ocorreu o acidente no trabalho", { required: true }),
      yn("emitida_cat", "CAT foi emitida?", { required: true }),
      area("sequelas_trabalho", "Sequelas e afastamentos"),
    ],
    [
      { catalogKey: "cat", label: "CAT", tier: "recommended" },
      { catalogKey: "atestados_acidente", label: "Atestados e laudos", tier: "essential" },
    ],
    vinculoCondicional
  ),
  "estabilidade-provisoria": trabBase(
    "Identificar motivo de estabilidade alegado.",
    [
      area("motivo_estabilidade", "Gestante, acidentado, CIPA ou outro", { required: true }),
      yn("demissao_ocorrida", "Houve demissao durante estabilidade?", { required: true }),
    ],
    [{ catalogKey: "comprovante_estabilidade", label: "Atestado, ata de CIPA ou documento do motivo", tier: "contextual" }],
    vinculoCondicional
  ),
  fgts: trabBase(
    "Verificar recolhimentos e saques relatados pelo trabalhador.",
    [
      yn("visualizou_extrato_fgts", "Cliente ja consultou extrato do FGTS?", { required: true }),
      area("irregularidade_fgts", "Diferencas ou ausencia de depositos relatados", { required: true }),
    ],
    [{ catalogKey: "extrato_fgts", label: "Extrato analitico do FGTS", tier: "recommended" }],
    vinculoCondicional
  ),
  "seguro-desemprego": trabBase(
    "Organizar desligamento e tentativas de habilitacao ao seguro-desemprego.",
    [
      area("forma_desligamento_sd", "Como ocorreu o desligamento", { required: true }),
      yn("solicitou_sd", "Ja solicitou o beneficio?", { required: true }),
    ],
    [
      { catalogKey: "trct_sd", label: "TRCT e chave de conectividade", tier: "essential" },
    ],
    vinculoCondicional
  ),
  "verbas-nao-pagas": trabBase(
    "Listar verbas em atraso segundo o relato do empregado.",
    [
      area("verbas_lista", "Salarios, ferias, 13o ou outras verbas não pagas", { required: true }),
      area("periodos_aberto", "Periodos em aberto", { required: true }),
    ],
    [{ catalogKey: "holerites_comparativo", label: "Holerites e comprovantes de pagamento", tier: "recommended" }],
    vinculoCondicional
  ),
  "acordo-trabalhista": trabBase(
    "Mapear negociacao em curso ou pretendida com a empresa.",
    [
      area("proposta_acordo", "Termos do acordo pretendido ou oferecido", { required: true }),
      yn("homologacao", "Envolve homologacao sindical ou judicial?", { required: true }),
    ],
    [{ catalogKey: "minuta_acordo", label: "Minuta ou proposta escrita", tier: "contextual" }],
    vinculoCondicional
  ),
};

export function getTrabalhistaSeed(slug: string): PopProcedureSeed | undefined {
  return SEEDS[slug];
}
import {
  VALIDATION_DISCLAIMER,
  baseMeta,
} from "@/constants/pops/content/content-meta";
import { area, txt, yn } from "@/constants/pops/content/field-helpers";
import type { PopProcedureSeed } from "@/types/pop-content";

const docEssential = [
  {
    catalogKey: "doc_rg_cpf",
    label: "RG e CPF",
    tier: "essential" as const,
  },
  {
    catalogKey: "cnis",
    label: "CNIS / extrato previdenciario",
    description: "Quando disponivel junto ao cliente.",
    tier: "essential" as const,
  },
];

function prevBase(
  objective: string,
  focusMain: PopProcedureSeed["mainQuestions"],
  checklistExtra: PopProcedureSeed["checklist"] = []
): PopProcedureSeed {
  return {
    meta: baseMeta(),
    objective,
    relevantInfo: VALIDATION_DISCLAIMER,
    attentionPoints: [
      "Conferir CNIS e documentos com o cliente; divergencias exigem analise tecnica.",
      "Beneficios anteriores ou indeferimentos devem ser mapeados com datas e numeros de processo, se houver.",
      "Nao prometer concessao, data de inicio de beneficio ou valor estimado neste atendimento.",
    ],
    mainQuestions: focusMain,
    complementQuestions: [
      area("beneficios_anteriores", "Beneficios ja requeridos ou recebidos (qual e quando)", {
        placeholder: "Tipo, situacao, numero NB ou protocolo...",
      }),
      area("vinculos_resumo", "Vinculos e contribuicoes relevantes relatados", {
        required: true,
      }),
      yn("possui_cnis_atualizado", "Cliente possui CNIS ou extrato atualizado?", {
        required: true,
      }),
    ],
    conditionalQuestions: [
      txt("protocolo_inss", "Numero de protocolo ou processo no INSS", {
        showWhen: { field: "beneficios_anteriores", op: "truthy" },
      }),
      area("doc_pendente_prev", "Documentacao previdenciaria ainda nao obtida", {
        showWhen: { field: "possui_cnis_atualizado", op: "eq", value: "nao" },
      }),
    ],
    checklist: [
      ...docEssential,
      {
        catalogKey: "comprovante_residencia",
        label: "Comprovante de residencia",
        tier: "recommended",
      },
      {
        catalogKey: "ctps_contratos",
        label: "CTPS, contratos ou comprovantes de vinculo",
        tier: "contextual",
      },
      ...checklistExtra,
    ],
  };
}

const SEEDS: Record<string, PopProcedureSeed> = {
  "aposentadoria-idade-urbana": prevBase(
    "Organizar informacoes sobre idade, tempo de contribuicao urbana e documentacao para analise de aposentadoria por idade urbana.",
    [
      txt("data_nascimento", "Data de nascimento", { required: true }),
      area("tempo_contribuicao", "Tempo de contribuicao relatado (urbano)", { required: true }),
      yn("contribuicao_ativa", "Ainda ha contribuicao em curso?", { required: true }),
    ]
  ),
  "aposentadoria-idade-rural": prevBase(
    "Mapear atividade rural, periodos no campo e provas documentais para analise de aposentadoria rural.",
    [
      area("atividade_rural", "Descricao da atividade rural exercida", { required: true }),
      area("periodos_rural", "Periodos em que trabalhou na atividade rural", { required: true }),
      yn("possui_dap", "Possui DAP ou documentos de produtor rural?", { required: true }),
    ],
    [
      {
        catalogKey: "dap",
        label: "DAP ou inscricao rural",
        tier: "essential",
      },
      {
        catalogKey: "contrato_rural",
        label: "Contratos, notas ou comprovantes de comercializacao",
        tier: "contextual",
      },
    ]
  ),
  "aposentadoria-especial": prevBase(
    "Levantar agentes nocivos, ambientes de trabalho e documentos de exposicao para analise de aposentadoria especial.",
    [
      area("agentes_nocivos", "Agentes nocivos ou atividades especiais relatadas", { required: true }),
      area("empresas_periodos", "Empresas e periodos de exposicao", { required: true }),
      yn("possui_ppp", "Possui PPP ou documentos tecnicos anteriores?", { required: true }),
    ],
    [
      { catalogKey: "ppp", label: "PPP", tier: "essential" },
      { catalogKey: "ltcat", label: "LTCAT ou laudos ambientais", tier: "contextual" },
    ]
  ),
  "aposentadoria-incapacidade-permanente": prevBase(
    "Organizar historico medico, incapacidade relatada e tramites previdenciarios para analise de aposentadoria por incapacidade.",
    [
      area("quadro_clinico", "Quadro clinico e limitacoes relatadas", { required: true }),
      area("historico_benef_incapacidade", "Auxilio-doenca ou afastamentos anteriores"),
      yn("pericia_previdencia", "Ja houve pericia no INSS?", { required: true }),
    ],
    [
      { catalogKey: "laudos_medicos", label: "Laudos e exames medicos", tier: "essential" },
      { catalogKey: "cartas_concessao", label: "Cartas de concessao ou indeferimento", tier: "contextual" },
    ]
  ),
  "aposentadoria-pessoa-com-deficiencia": prevBase(
    "Registrar deficiencia, barreiras e documentacao para analise do beneficio previdenciario da pessoa com deficiencia.",
    [
      area("deficiencia_relato", "Deficiencia e impacto na vida e no trabalho", { required: true }),
      yn("avaliacao_medica_social", "Ja passou por avaliacao medica ou social?", { required: true }),
      area("documentos_pcd", "Documentos medicos ou sociais ja reunidos"),
    ],
    [
      {
        catalogKey: "docs_medicos_pcd",
        label: "Laudos e relatorios medicos",
        tier: "essential",
      },
    ]
  ),
  "auxilio-incapacidade-temporaria": prevBase(
    "Coletar afastamento atual, tratamento e documentacao para analise de auxilio por incapacidade temporaria.",
    [
      area("motivo_afastamento", "Motivo do afastamento e CID informado", { required: true }),
      txt("data_afastamento", "Data de inicio do afastamento"),
      yn("empregado_ou_autonomo", "E empregado, contribuinte individual ou outra situacao?", {
        required: true,
      }),
    ],
    [{ catalogKey: "atestados", label: "Atestados e receitas medicas", tier: "essential" }]
  ),
  "auxilio-acidente": prevBase(
    "Registrar acidente, sequelas e vinculos para analise de auxilio-acidente.",
    [
      area("descricao_acidente", "Como ocorreu o acidente e sequelas atuais", { required: true }),
      yn("emite_cat", "CAT foi emitida?", { required: true }),
      area("vinculo_epoca", "Vinculo com a empresa na epoca do acidente"),
    ],
    [
      { catalogKey: "cat", label: "CAT", tier: "recommended" },
      { catalogKey: "laudo_sequelas", label: "Laudos de sequelas", tier: "essential" },
    ]
  ),
  "bpc-loas-idoso": prevBase(
    "Organizar composicao familiar, renda e documentacao para analise de BPC/LOAS pessoa idosa.",
    [
      txt("idade_cliente", "Idade do requerente", { required: true }),
      area("composicao_familiar", "Composicao familiar e moradores do mesmo domicilio", {
        required: true,
      }),
      area("renda_familiar", "Renda familiar relatada (fontes)", { required: true }),
    ],
    [
      { catalogKey: "cadunico", label: "Cadastro Unico / comprovantes sociais", tier: "contextual" },
      { catalogKey: "comprovante_renda", label: "Comprovantes de renda da familia", tier: "recommended" },
    ]
  ),
  "bpc-loas-deficiencia": prevBase(
    "Registrar deficiencia de longo prazo, renda e documentos para analise de BPC/LOAS pessoa com deficiencia.",
    [
      area("deficiencia_bpc", "Deficiencia e impedimentos de longo prazo", { required: true }),
      area("composicao_renda_bpc", "Composicao familiar e renda per capita relatada", {
        required: true,
      }),
    ],
    [
      { catalogKey: "laudo_bpc", label: "Laudos medicos e relatorios sociais", tier: "essential" },
    ]
  ),
  "pensao-por-morte": prevBase(
    "Identificar falecimento, dependentes elegiveis e historico previdenciario para analise de pensao por morte.",
    [
      txt("data_obito", "Data do obito", { required: true }),
      area("dependentes", "Dependentes ou beneficiarios potenciais", { required: true }),
      area("segurado_falecido", "Situacao previdenciaria do segurado falecido (relato)"),
    ],
    [
      { catalogKey: "certidao_obito", label: "Certidao de obito", tier: "essential" },
      { catalogKey: "docs_dependentes", label: "Documentos dos dependentes", tier: "recommended" },
    ]
  ),
  "auxilio-reclusao": prevBase(
    "Mapear recolhimento a prisao, dependentes e documentacao para analise de auxilio-reclusao.",
    [
      area("situacao_prisao", "Situacao de recolhimento e regime (relato)", { required: true }),
      area("dependentes_reclusao", "Dependentes que buscam o beneficio", { required: true }),
      yn("segurado_contribuinte", "Segurado estava contribuindo antes da prisao?", { required: true }),
    ],
    [
      { catalogKey: "certidao_carcere", label: "Certidao ou comprovante da unidade prisional", tier: "contextual" },
    ]
  ),
  "salario-maternidade": prevBase(
    "Organizar gestacao, parto, adocao ou guarda e vinculos para analise de salario-maternidade.",
    [
      area("motivo_maternidade", "Gestacao, parto, adocao ou guarda para adocao", { required: true }),
      txt("data_evento", "Data prevista ou ocorrida do parto/evento"),
      area("vinculo_maternidade", "Vinculo ou contribuicao na data do evento"),
    ],
    [
      { catalogKey: "atestado_gestacao", label: "Atestado medico ou documentos do evento", tier: "essential" },
    ]
  ),
  "revisao-beneficio": prevBase(
    "Levantar beneficio atual, motivo da revisao e documentos de calculo para analise de revisao.",
    [
      txt("numero_beneficio", "Numero do beneficio atual", { required: true }),
      area("motivo_revisao", "O que o cliente deseja revisar (relato)", { required: true }),
      area("historico_cartas", "Cartas de concessao, indeferimento ou extratos de pagamento"),
    ],
    [
      { catalogKey: "memoria_calculo", label: "Memoria de calculo ou extratos de pagamento", tier: "recommended" },
    ]
  ),
  "planejamento-previdenciario": prevBase(
    "Mapear situacao contributiva e objetivos para planejamento previdenciario orientativo.",
    [
      area("objetivo_planejamento", "Objetivo do cliente (aposentadoria, complementacao, etc.)", {
        required: true,
      }),
      area("historico_profissional", "Historico profissional e fontes de renda", { required: true }),
      yn("simulacao_desejada", "Deseja comparar cenarios (sem garantir resultado)?", { required: true }),
    ],
    [
      { catalogKey: "cnis_completo", label: "CNIS atualizado", tier: "recommended" },
      { catalogKey: "carnes_rf", label: "GPS / comprovantes de contribuicao avulsa", tier: "contextual" },
    ]
  ),
  "analise-vinculos-contribuicoes": prevBase(
    "Revisar vinculos, lacunas e contribuicoes para analise tecnica de CNIS e tempo de servico.",
    [
      area("duvidas_cnis", "Divergencias ou duvidas no CNIS relatadas", { required: true }),
      area("vinculos_lista", "Lista de empregadores e periodos informados", { required: true }),
      yn("contribuicao_sem_vinculo", "Ha contribuicao sem vinculo registrado?", { required: true }),
    ],
    [
      { catalogKey: "ctps_completa", label: "CTPS e contratos", tier: "recommended" },
      { catalogKey: "gfip_rais", label: "GFIP, RAIS ou documentos do empregador", tier: "contextual" },
    ]
  ),
};

export function getPrevidenciarioSeed(slug: string): PopProcedureSeed | undefined {
  return SEEDS[slug];
}
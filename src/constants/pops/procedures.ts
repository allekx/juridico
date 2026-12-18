import type { PopCategoryDefinition, PopProcedureDefinition } from "@/types/pops";

function proc(
  slug: string,
  title: string,
  description: string,
  opts?: { stepCount?: number; estimatedMinutes?: number }
): PopProcedureDefinition {
  return {
    slug,
    title,
    description,
    stepCount: opts?.stepCount ?? 5,
    ...(opts?.estimatedMinutes != null
      ? { estimatedMinutes: opts.estimatedMinutes }
      : {}),
  };
}

const PREVIDENCIARIO_PROCEDURES: PopProcedureDefinition[] = [
  proc(
    "aposentadoria-idade-urbana",
    "Aposentadoria por idade urbana",
    "Roteiro para levantar requisitos, tempo de contribuição e documentação de aposentadoria urbana."
  ),
  proc(
    "aposentadoria-idade-rural",
    "Aposentadoria por idade rural",
    "Coleta de provas de atividade rural, DAP, contratos e períodos de trabalho no campo.",
    { estimatedMinutes: 50 }
  ),
  proc(
    "aposentadoria-especial",
    "Aposentadoria especial",
    "Mapeamento de agentes nocivos, PPP, LTCAT e períodos especiais.",
    { stepCount: 6, estimatedMinutes: 55 }
  ),
  proc(
    "aposentadoria-incapacidade-permanente",
    "Aposentadoria por incapacidade permanente",
    "Análise de laudos, benefício por incapacidade e conversão para aposentadoria.",
    { estimatedMinutes: 45 }
  ),
  proc(
    "aposentadoria-pessoa-com-deficiencia",
    "Aposentadoria da pessoa com deficiência",
    "Avaliação da deficiência, enquadramento e requisitos específicos.",
    { stepCount: 6 }
  ),
  proc(
    "auxilio-incapacidade-temporaria",
    "Auxílio por incapacidade temporária",
    "Entrevista sobre afastamento, CID, perícia e documentos médicos.",
    { estimatedMinutes: 35 }
  ),
  proc(
    "auxilio-acidente",
    "Auxílio-acidente",
    "Verificação de sequela, nexo causal e pedido de auxílio-acidente.",
    { estimatedMinutes: 40 }
  ),
  proc(
    "bpc-loas-idoso",
    "BPC/LOAS para pessoa idosa",
    "Critérios de idade, miserabilidade e composição familiar.",
    { estimatedMinutes: 40 }
  ),
  proc(
    "bpc-loas-deficiencia",
    "BPC/LOAS para pessoa com deficiência",
    "Deficiência, renda per capita e documentos sociais.",
    { estimatedMinutes: 45 }
  ),
  proc(
    "pensao-por-morte",
    "Pensão por morte",
    "Dependentes elegíveis, vínculo e requerimento do benefício.",
    { estimatedMinutes: 35 }
  ),
  proc(
    "auxilio-reclusao",
    "Auxílio-reclusão",
    "Dependentes do segurado recolhido à prisão em regime fechado.",
    { estimatedMinutes: 30 }
  ),
  proc(
    "salario-maternidade",
    "Salário-maternidade",
    "Gestação, adoção, guarda para fins de adoção e prazos.",
    { estimatedMinutes: 30 }
  ),
  proc(
    "revisao-beneficio",
    "Revisão de benefício",
    "Histórico de cálculo, índices e teses de revisão aplicáveis.",
    { stepCount: 6, estimatedMinutes: 50 }
  ),
  proc(
    "planejamento-previdenciario",
    "Planejamento previdenciário",
    "Simulação de cenários, melhor data e orientação preventiva.",
    { stepCount: 7, estimatedMinutes: 60 }
  ),
  proc(
    "analise-vinculos-contribuicoes",
    "Análise de vínculos e contribuições",
    "CNIS, extratos, recolhimentos em aberto e retificações.",
    { stepCount: 6, estimatedMinutes: 45 }
  ),
];

const CRIMINAL_PROCEDURES: PopProcedureDefinition[] = [
  proc(
    "atendimento-flagrante",
    "Atendimento de flagrante",
    "Presença na delegacia, direitos do preso e providências imediatas.",
    { stepCount: 4, estimatedMinutes: 90 }
  ),
  proc(
    "acompanhamento-inquerito",
    "Acompanhamento de inquérito policial",
    "Fase investigatória, diligências e estratégia defensiva inicial.",
    { estimatedMinutes: 45 }
  ),
  proc(
    "defesa-processo-criminal",
    "Defesa em processo criminal",
    "Peças, provas, testemunhas e linha defensiva na ação penal.",
    { stepCount: 6, estimatedMinutes: 55 }
  ),
  proc(
    "audiencia-custodia",
    "Audiência de custódia",
    "Checklist pré-audiência, pedidos e fundamentos para liberdade.",
    { stepCount: 4, estimatedMinutes: 40 }
  ),
  proc(
    "liberdade-provisoria",
    "Liberdade provisória",
    "Requisitos, medidas cautelares e pedido de soltura.",
    { estimatedMinutes: 40 }
  ),
  proc(
    "habeas-corpus",
    "Habeas corpus",
    "Constrangimento ilegal, competência e urgência.",
    { stepCount: 5, estimatedMinutes: 50 }
  ),
  proc(
    "defesa-audiencia",
    "Defesa em audiência",
    "Preparação de oitiva, acareação e sustentação oral.",
    { estimatedMinutes: 35 }
  ),
  proc(
    "acompanhamento-execucao-penal",
    "Acompanhamento de execução penal",
    "Progressão, livramento, remição e incidentes.",
    { stepCount: 6, estimatedMinutes: 45 }
  ),
  proc(
    "revisao-criminal",
    "Revisão criminal",
    "Novas provas, erro judiciário e cabimento da ação.",
    { estimatedMinutes: 50 }
  ),
];

const FAMILIA_PROCEDURES: PopProcedureDefinition[] = [
  proc(
    "divorcio-consensual",
    "Divórcio consensual",
    "Acordo de partilha, guarda e visitas em cartório ou judicial.",
    { estimatedMinutes: 40 }
  ),
  proc(
    "divorcio-litigioso",
    "Divórcio litigioso",
    "Conflitos patrimoniais, guarda disputada e provas.",
    { stepCount: 6, estimatedMinutes: 50 }
  ),
  proc(
    "guarda-filhos",
    "Guarda de filhos",
    "Melhor interesse da criança, moradia e convivência.",
    { estimatedMinutes: 45 }
  ),
  proc(
    "regulamentacao-convivencia",
    "Regulamentação de convivência",
    "Calendário de visitas, feriados e férias.",
    { estimatedMinutes: 35 }
  ),
  proc(
    "pensao-alimenticia",
    "Pensão alimentícia",
    "Necessidade, capacidade contributiva e valores.",
    { estimatedMinutes: 40 }
  ),
  proc(
    "revisao-pensao-alimenticia",
    "Revisão de pensão alimentícia",
    "Mudança de necessidade ou capacidade financeira.",
    { estimatedMinutes: 35 }
  ),
  proc(
    "exoneracao-alimentos",
    "Exoneração de alimentos",
    "Maioridade, independência financeira e encerramento.",
    { estimatedMinutes: 30 }
  ),
  proc(
    "reconhecimento-uniao-estavel",
    "Reconhecimento de união estável",
    "Provas de convivência pública e objetivos comuns.",
    { estimatedMinutes: 35 }
  ),
  proc(
    "dissolucao-uniao-estavel",
    "Dissolução de união estável",
    "Partilha, dependentes e acordos.",
    { estimatedMinutes: 40 }
  ),
  proc(
    "investigacao-paternidade",
    "Investigação de paternidade",
    "Genética, registro e efeitos jurídicos.",
    { estimatedMinutes: 40 }
  ),
  proc(
    "inventario-partilha",
    "Inventário e partilha",
    "Herdeiros, bens, dívidas e planejamento sucessório.",
    { stepCount: 7, estimatedMinutes: 60 }
  ),
  proc(
    "alvara-judicial",
    "Alvará judicial",
    "Autorização judicial para atos específicos patrimoniais ou pessoais.",
    { estimatedMinutes: 30 }
  ),
];

const TRABALHISTA_PROCEDURES: PopProcedureDefinition[] = [
  proc(
    "reclamacao-trabalhista",
    "Reclamação trabalhista",
    "Fatos, pedidos, valor da causa e documentos iniciais.",
    { stepCount: 6, estimatedMinutes: 50 }
  ),
  proc(
    "verbas-rescisorias",
    "Verbas rescisórias",
    "TRCT, prazos de pagamento e diferenças.",
    { estimatedMinutes: 35 }
  ),
  proc(
    "rescisao-indireta",
    "Rescisão indireta",
    "Falta grave do empregador e provas.",
    { estimatedMinutes: 40 }
  ),
  proc(
    "reconhecimento-vinculo",
    "Reconhecimento de vínculo empregatício",
    "Subordinação, habitualidade, onerosidade e pessoalidade.",
    { estimatedMinutes: 45 }
  ),
  proc(
    "horas-extras",
    "Horas extras",
    "Jornada, controle de ponto e reflexos.",
    { estimatedMinutes: 40 }
  ),
  proc(
    "adicional-insalubridade",
    "Adicional de insalubridade",
    "Agentes nocivos, laudos e percentuais.",
    { estimatedMinutes: 40 }
  ),
  proc(
    "adicional-periculosidade",
    "Adicional de periculosidade",
    "Atividades de risco e enquadramento legal.",
    { estimatedMinutes: 40 }
  ),
  proc(
    "assedio-moral",
    "Assédio moral",
    "Condutas reiteradas, provas e danos morais.",
    { estimatedMinutes: 45 }
  ),
  proc(
    "acidente-trabalho",
    "Acidente de trabalho",
    "CAT, sequelas, estabilidade e indenizações.",
    { stepCount: 6, estimatedMinutes: 50 }
  ),
  proc(
    "estabilidade-provisoria",
    "Estabilidade provisória",
    "Gestante, acidentário, CIPA e dirigente sindical.",
    { estimatedMinutes: 35 }
  ),
  proc(
    "fgts",
    "FGTS",
    "Depósitos, saque e diferenças.",
    { estimatedMinutes: 30 }
  ),
  proc(
    "seguro-desemprego",
    "Seguro-desemprego",
    "Requisitos, parcelas e orientação ao trabalhador.",
    { estimatedMinutes: 25 }
  ),
  proc(
    "verbas-nao-pagas",
    "Verbas não pagas",
    "Salários, férias, 13º e reflexos em aberto.",
    { estimatedMinutes: 35 }
  ),
  proc(
    "acordo-trabalhista",
    "Acordo trabalhista",
    "Negociação, homologação e cláusulas do acordo.",
    { estimatedMinutes: 40 }
  ),
];

export const POP_CATEGORIES: PopCategoryDefinition[] = [
  {
    slug: "previdenciario",
    title: "Direito Previdenciário",
    shortTitle: "Previdenciário",
    description:
      "Benefícios do INSS, revisões, planejamento e análise de contribuições.",
    procedures: PREVIDENCIARIO_PROCEDURES,
  },
  {
    slug: "criminal",
    title: "Direito Criminal",
    shortTitle: "Criminal",
    description:
      "Flagrante, inquérito, defesa penal, custódia e execução da pena.",
    procedures: CRIMINAL_PROCEDURES,
  },
  {
    slug: "familia",
    title: "Direito de Família",
    shortTitle: "Família",
    description:
      "Divórcio, guarda, alimentos, união estável e sucessões familiares.",
    procedures: FAMILIA_PROCEDURES,
  },
  {
    slug: "trabalhista",
    title: "Direito Trabalhista",
    shortTitle: "Trabalhista",
    description:
      "Rescisões, vínculos, verbas, assédio e reclamações trabalhistas.",
    procedures: TRABALHISTA_PROCEDURES,
  },
];
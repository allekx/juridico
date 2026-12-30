/**
 * Arquitetura editorial e referências para Direito Previdenciário (GEO/AEO).
 * Temas marcados como backlog são planejamento  não implicam artigo publicado.
 */

export const PREVIDENCIARIO_OFFICIAL_SOURCES = [
  {
    label: "INSS  Instituto Nacional do Seguro Social",
    url: "https://www.gov.br/inss/pt-br",
  },
  {
    label: "Meu INSS (serviços e agendamentos)",
    url: "https://meu.inss.gov.br/",
  },
  {
    label: "Lei nº 8.213/1991 (Planalto)  benefícios da Previdência Social",
    url: "http://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm",
  },
  {
    label: "Lei nº 8.742/1993 (LOAS)  BPC e assistência social",
    url: "http://www.planalto.gov.br/ccivil_03/leis/l8742.htm",
  },
  {
    label: "Constituição Federal  seguridade social (Planalto)",
    url: "http://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
  },
] as const;

/** Grupos temáticos para navegação e compreensão semântica (página da área). */
export const PREVIDENCIARIO_THEMATIC_CLUSTERS = [
  {
    id: "aposentadorias",
    title: "Aposentadorias e planejamento",
    summary:
      "Regras de idade, tempo de contribuição, atividade especial, rural e demais modalidades previstas em lei, com análise de CNIS e documentação.",
    topics: [
      "Aposentadoria por idade e por tempo de contribuição",
      "Regras de transição (Reforma da Previdência de 2019)",
      "Aposentadoria especial e tempo rural",
      "Planejamento previdenciário e simulação de cenários",
    ],
    intent: "informational" as const,
  },
  {
    id: "incapacidade",
    title: "Incapacidade e afastamentos",
    summary:
      "Benefícios ligados à incapacidade laboral, perícias e documentação médica, sem confundir benefício temporário com aposentadoria por incapacidade permanente.",
    topics: [
      "Auxílio por incapacidade temporária",
      "Aposentadoria por incapacidade permanente",
      "Auxílio-acidente",
      "Perícias e laudos médicos",
    ],
    intent: "informational" as const,
  },
  {
    id: "familiares-assistencia",
    title: "Benefícios familiares e assistência",
    summary:
      "Pensão por morte, salário-maternidade, auxílio-reclusão e BPC/LOAS  cada instituto possui requisitos próprios; o BPC não exige contribuição previdenciária.",
    topics: [
      "Pensão por morte",
      "Salário-maternidade",
      "Auxílio-reclusão",
      "BPC/LOAS (assistência social)",
    ],
    intent: "informational" as const,
  },
  {
    id: "revisoes-negativas",
    title: "Revisões, negativas e recursos",
    summary:
      "Correção de benefícios concedidos, indeferimentos do INSS e caminhos administrativos e judiciais conforme o caso.",
    topics: [
      "Revisão de benefícios e valores",
      "Indeferimento ou cessação pelo INSS",
      "Recursos administrativos",
      "Ação judicial quando cabível",
    ],
    intent: "consideration" as const,
  },
] as const;

/**
 * Inventário editorial (diagnóstico). status:
 * - published_on_site  conteúdo na landing / FAQ
 * - partial  citado superficialmente
 * - gap  tema prioritário sem artigo dedicado no blog (ver sitemap/blog)
 * - backlog  candidato a artigo futuro (revisão jurídica obrigatória)
 */
export const PREVIDENCIARIO_TOPIC_INVENTORY = [
  { topic: "Aposentadorias (modalidades gerais)", status: "published_on_site" as const },
  { topic: "Auxílio por incapacidade temporária", status: "published_on_site" as const },
  { topic: "Aposentadoria por incapacidade permanente", status: "published_on_site" as const },
  { topic: "Pensão por morte", status: "published_on_site" as const },
  { topic: "Revisão de benefícios", status: "partial" as const },
  { topic: "Recurso contra indeferimento do INSS", status: "partial" as const },
  { topic: "Tempo rural e especial", status: "partial" as const },
  { topic: "BPC/LOAS", status: "partial" as const },
  { topic: "Salário-maternidade", status: "partial" as const },
  { topic: "Auxílio-reclusão", status: "partial" as const },
  { topic: "Auxílio-acidente", status: "gap" as const },
  { topic: "Documentação para requerimentos (guia completo)", status: "backlog" as const },
  {
    topic:
      "Artigo-pilar INSS indeferimento (rascunho no CMS até revisão)",
    status: "partial" as const,
  },
] as const;

/** Sugestões de artigos-pilar (não publicados automaticamente). */
export const PREVIDENCIARIO_EDITORIAL_BACKLOG = [
  "O que fazer quando o INSS nega o benefício: prazos e primeiros passos",
  "Auxílio por incapacidade temporária: requisitos gerais e documentos usuais",
  "Aposentadoria por incapacidade permanente x benefício temporário: diferenças essenciais",
  "BPC (LOAS): quem pode solicitar e o que não é aposentadoria por contribuição",
  "Revisão de benefício previdenciário: quando a revisão pode ser analisada",
  "Planejamento previdenciário: por que o CNIS deve ser conferido antes do pedido",
] as const;

export const PREVIDENCIARIO_CONTENT_NOTICE =
  "Informações de caráter geral, sujeitas a alterações legislativas e administrativas. A concessão de benefícios depende do preenchimento dos requisitos legais e da análise do INSS ou do Judiciário, conforme o caso. Não constitui garantia de resultado.";

export const PREVIDENCIARIO_BLOG_TAG = "previdencia" as const;
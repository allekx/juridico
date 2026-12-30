import {
  Briefcase,
  Heart,
  Users,
  Gavel,
  type LucideIcon,
} from "lucide-react";
import type { PracticeAreaDetail } from "@/types/practice-area";

export const PRACTICE_AREA_SLUGS = [
  "previdenciario",
  "familia",
  "criminal",
  "trabalhista",
] as const;

export type PracticeAreaSlug = (typeof PRACTICE_AREA_SLUGS)[number];

/** Destaque na home — previdenciário é o carro-chefe. */
export const PRIMARY_PRACTICE_AREA_SLUG = "previdenciario" as const satisfies PracticeAreaSlug;

export const HOME_FEATURED_PRACTICE_AREA_SLUGS = PRACTICE_AREA_SLUGS;

const sharedBenefits = {
  consultoria: {
    title: "Consultoria preventiva",
    description:
      "Identificamos riscos antes que se tornem litígios, economizando tempo e recursos.",
  },
  acompanhamento: {
    title: "Acompanhamento personalizado",
    description:
      "Advogado dedicado ao seu caso, com atualizações pelo portal do cliente.",
  },
  estrategia: {
    title: "Estratégia sob medida",
    description:
      "Cada demanda recebe análise individualizada e estratégia adequada ao caso concreto.",
  },
};

function area(
  data: Omit<PracticeAreaDetail, "icon"> & { icon: LucideIcon }
): PracticeAreaDetail {
  return data;
}

export const PRACTICE_AREAS_DATA: Record<PracticeAreaSlug, PracticeAreaDetail> = {
  trabalhista: area({
    slug: "trabalhista",
    title: "Direito Trabalhista",
    shortTitle: "Trabalhista",
    icon: Briefcase,
    metaDescription:
      "Advogados com atuação em Direito Trabalhista. Defesa de empresas e trabalhadores, ações rescisórias, acordos e consultoria preventiva.",
    banner: {
      overline: "Área de Atuação",
      title: "Direito Trabalhista",
      subtitle:
        "Assessoria completa para empresas e trabalhadores, da prevenção de passivos à defesa em ações individuais e coletivas.",
    },
    description: {
      title: "Proteção jurídica nas relações de trabalho",
      paragraphs: [
        "O Direito Trabalhista exige conhecimento técnico aprofundado e atualização constante diante das mudanças legislativas e jurisprudenciais. Nossa equipe atua tanto na defesa de empresas quanto na proteção dos direitos de trabalhadores.",
        "Oferecemos consultoria preventiva para reduzir passivos trabalhistas, estruturação de contratos e políticas internas, além de representação em reclamações trabalhistas, negociações coletivas e acordos extrajudiciais.",
        "Atuamos perante a Justiça do Trabalho com visão estratégica e acompanhamento processual, sempre com análise das particularidades de cada demanda.",
      ],
    },
    benefits: {
      title: "Por que escolher nossa equipe trabalhista",
      items: [
        sharedBenefits.consultoria,
        {
          title: "Redução de passivos",
          description:
            "Auditorias trabalhistas e adequação de práticas para minimizar riscos futuros.",
        },
        sharedBenefits.acompanhamento,
        {
          title: "Negociação estratégica",
          description:
            "Atuação em acordos coletivos, homologações e transações com foco em economia.",
        },
      ],
    },
    cases: {
      title: "Casos que atendemos",
      items: [
        "Reclamações trabalhistas e defesas empresariais",
        "Rescisões contratuais e cálculos de verbas rescisórias",
        "Assédio moral e sexual no ambiente de trabalho",
        "Acidentes de trabalho e doenças ocupacionais",
        "Negociações sindicais e acordos coletivos",
        "Consultoria em terceirização e pejotização",
        "Execuções e cumprimentos de sentença trabalhista",
      ],
    },
    faq: [
      {
        question: "Fui demitido sem justa causa. Quais são meus direitos?",
        answer:
          "Você tem direito a aviso prévio, saldo de salário, férias proporcionais + 1/3, 13º proporcional, FGTS + multa de 40% e seguro-desemprego (se elegível). Analisamos seu contrato para identificar eventuais direitos adicionais.",
      },
      {
        question: "Minha empresa pode ser processada por um ex-funcionário?",
        answer:
          "Sim. Reclamações podem ocorrer até 2 anos após o término do contrato. Por isso, recomendamos documentação adequada e consultoria preventiva para reduzir riscos.",
      },
      {
        question: "É possível fazer acordo antes do julgamento?",
        answer:
          "Sim. A conciliação é incentivada em todas as fases. Nossa equipe negocia acordos vantajosos sempre que possível, reduzindo custos e tempo de processo.",
      },
    ],
    cta: {
      title: "Precisa de orientação trabalhista?",
      description:
        "Agende uma consulta e receba análise personalizada do seu caso, para empregador ou trabalhador.",
    },
  }),

  previdenciario: area({
    slug: "previdenciario",
    title: "Direito Previdenciário",
    shortTitle: "Previdenciário",
    icon: Heart,
    metaDescription:
      "Direito Previdenciário em Manaus/AM: aposentadorias, benefícios do INSS, incapacidade, pensão, revisões e recursos administrativos. Orientação informativa e atuação conforme o caso.",
    banner: {
      overline: "Área de Atuação",
      title: "Direito Previdenciário",
      subtitle:
        "Atuamos na busca de benefícios previdenciários com análise técnica de contribuições, revisões e recursos administrativos e judiciais.",
    },
    description: {
      title: "Direitos previdenciários em foco",
      paragraphs: [
        "O sistema previdenciário brasileiro é complexo e as regras mudam frequentemente. Muitos segurados têm benefícios negados ou concedidos com valores inferiores ao devido.",
        "Nossa equipe previdenciária analisa seu histórico de contribuições, identifica a melhor regra de aposentadoria e atua em concessões, revisões e restabelecimentos de benefícios junto ao INSS e à Justiça Federal.",
        "Atendemos desde a fase administrativa até recursos em todas as instâncias, com foco em agilidade e na correção do benefício quando cabível.",
      ],
    },
    benefits: {
      title: "Nossos diferenciais previdenciários",
      items: [
        {
          title: "Análise de CNIS e contribuições",
          description:
            "Verificação completa do histórico para identificar falhas e oportunidades de correção.",
        },
        {
          title: "Simulação de aposentadoria",
          description:
            "Comparamos regras de transição e cenários possíveis com base no CNIS, sem garantir data ou valor de benefício.",
        },
        sharedBenefits.acompanhamento,
        {
          title: "Atuação administrativa e judicial",
          description:
            "Acompanhamos o processo do requerimento inicial até eventuais recursos.",
        },
      ],
    },
    cases: {
      title: "Casos que atendemos",
      items: [
        "Aposentadorias por idade, tempo de contribuição e especial",
        "Benefício de incapacidade temporária (auxílio-doença)",
        "Aposentadoria por incapacidade permanente",
        "Pensão por morte, salário-maternidade e auxílio-reclusão",
        "BPC/LOAS (benefício assistencial — requisitos distintos da aposentadoria)",
        "Revisão de benefícios (incluindo discussões como Vida Toda, quando cabíveis)",
        "Inclusão de tempo rural e períodos especiais",
        "Recursos contra indeferimento do INSS",
      ],
    },
    faq: [
      {
        question: "O INSS negou meu benefício. O que fazer?",
        answer:
          "Em regra, é possível apresentar recurso administrativo no prazo indicado na notificação (frequentemente 30 dias). Se o indeferimento for mantido, pode ser avaliada a via judicial. A estratégia depende do benefício, dos motivos da negativa e da documentação disponível.",
      },
      {
        question: "Qual a diferença entre auxílio por incapacidade temporária e aposentadoria por incapacidade permanente?",
        answer:
          "São benefícios distintos previstos na Lei nº 8.213/1991. O auxílio por incapacidade temporária pressupõe incapacidade laboral temporária, com exigências de qualidade de segurado e carência, além de perícia do INSS. A aposentadoria por incapacidade permanente exige incapacidade permanente para o trabalho, com requisitos próprios. A conversão ou o pedido adequado dependem do laudo, do histórico e da análise individual.",
      },
      {
        question: "O BPC (LOAS) é a mesma coisa que aposentadoria?",
        answer:
          "Não. O Benefício de Prestação Continuada (BPC), previsto na Lei nº 8.742/1993, é benefício assistencial para idosos a partir de 65 anos ou pessoa com deficiência, observados critérios de renda familiar e demais requisitos legais — sem exigência de contribuição previdenciária. Aposentadorias exigem contribuições e regras próprias do Regime Geral. Cada pedido deve ser analisado conforme documentação e legislação vigente.",
      },
      {
        question: "Quais documentos costumo precisar para um pedido no INSS?",
        answer:
          "Varia conforme o benefício: em geral, pedem-se documentos de identificação (RG, CPF), inscrição previdenciária, comprovantes de contribuição (como o CNIS), certidões civis quando aplicável, e laudos ou atestados médicos nos casos de incapacidade. Para tempo rural ou atividade especial, podem ser exigidas provas adicionais (ITR, notas fiscais, PPP/LTCAT, etc.). O INSS pode solicitar outros documentos após a análise inicial.",
      },
      {
        question: "Posso me aposentar antes dos 65 anos?",
        answer:
          "Depende da sua idade, tempo de contribuição, tipo de atividade e enquadramento nas regras permanentes ou de transição da Reforma da Previdência (Emenda Constitucional nº 103/2019). Uma simulação com base no CNIS ajuda a comparar cenários, mas só após a análise documental é possível indicar caminhos plausíveis.",
      },
      {
        question: "Trabalhei no campo. Esse tempo conta?",
        answer:
          "O trabalho rural pode ser reconhecido como tempo de contribuição ou atividade específica quando comprovado conforme exigências legais (documentos rurais, declarações, notas fiscais, ITR, entre outros). Cada período deve ser conferido individualmente.",
      },
    ],
    cta: {
      title: "Dúvidas sobre aposentadoria ou benefício?",
      description:
        "Solicite análise preliminar do seu histórico previdenciário com advogados do escritório (consulte condições da primeira consulta no FAQ).",
    },
  }),

  familia: area({
    slug: "familia",
    title: "Direito de Família",
    shortTitle: "Família",
    icon: Users,
    metaDescription:
      "Advogados de Família em Manaus/AM. Divórcio, guarda, pensão alimentícia, inventário, união estável e mediação familiar.",
    banner: {
      overline: "Área de Atuação",
      title: "Direito de Família e Sucessões",
      subtitle:
        "Conduzimos questões familiares com sensibilidade, discrição e firmeza técnica, buscando soluções justas e duradouras.",
    },
    description: {
      title: "Acompanhamento humanizado em momentos delicados",
      paragraphs: [
        "Questões familiares envolvem não apenas aspectos jurídicos, mas emoções e relações pessoais profundas. Nossa abordagem combina expertise técnica com comunicação clara e respeitosa.",
        "Atuamos em divórcios consensuais e litigiosos, partilha de bens, guarda e visitação, pensão alimentícia, reconhecimento e dissolução de união estável, além de inventários e planejamento sucessório.",
        "Sempre que possível, priorizamos a mediação e soluções consensuais. Quando necessário, defendemos seus interesses com vigor em juízo.",
      ],
    },
    benefits: {
      title: "Como conduzimos casos de família",
      items: [
        {
          title: "Sigilo e discrição",
          description:
            "Tratamos cada caso com absoluta confidencialidade e respeito à privacidade.",
        },
        {
          title: "Mediação familiar",
          description:
            "Buscamos acordos que preservem relações, especialmente quando há filhos envolvidos.",
        },
        sharedBenefits.estrategia,
        {
          title: "Atuação multidisciplinar",
          description:
            "Parceria com psicólogos e assistentes sociais quando necessário.",
        },
      ],
    },
    cases: {
      title: "Casos que atendemos",
      items: [
        "Divórcio consensual e litigioso",
        "Guarda compartilhada e unilateral",
        "Pensão alimentícia (fixação, revisão e execução)",
        "Partilha de bens e união estável",
        "Inventário judicial e extrajudicial",
        "Reconhecimento e negatória de paternidade",
        "Planejamento sucessório e testamentos",
      ],
    },
    faq: [
      {
        question: "Preciso de advogado para divórcio consensual?",
        answer:
          "Sim. Mesmo em casos amigáveis, a assistência de advogado é obrigatória. Conduzimos todo o processo de forma rápida e com custos reduzidos.",
      },
      {
        question: "Como é definida a guarda dos filhos?",
        answer:
          "A guarda compartilhada é a regra. O juiz avalia o melhor interesse da criança, considerando vínculos, capacidade dos pais e desejos do menor (se maduro suficiente).",
      },
      {
        question: "Posso alterar o valor da pensão alimentícia?",
        answer:
          "Sim, mediante ação de revisão quando houver mudança na capacidade financeira do alimentante ou nas necessidades do alimentado.",
      },
    ],
    cta: {
      title: "Precisa de orientação familiar?",
      description:
        "Agende uma consulta reservada. Estamos prontos para ouvir e orientar com empatia.",
    },
  }),

  criminal: area({
    slug: "criminal",
    title: "Direito Criminal",
    shortTitle: "Criminal",
    icon: Gavel,
    metaDescription:
      "Defesa criminal especializada. Inquéritos, tribunais do júri, habeas corpus, recursos e defesa empresarial penal.",
    banner: {
      overline: "Área de Atuação",
      title: "Direito Criminal",
      subtitle:
        "Defesa técnica e estratégica em todas as fases, do inquérito policial ao Supremo Tribunal Federal.",
    },
    description: {
      title: "Defesa criminal com rigor e dedicação",
      paragraphs: [
        "Enfrentar o sistema criminal é uma das experiências mais desgastantes que um cidadão pode vivenciar. A escolha do advogado criminalista é decisiva para o resultado do caso e para a preservação de direitos fundamentais.",
        "Nossa equipe criminal atua em inquéritos policiais, audiências de custódia, defesa pré-processual, tribunais do júri, recursos em todas as instâncias e habeas corpus com urgência.",
        "Também oferecemos consultoria em compliance penal empresarial e defesa de pessoas jurídicas em crimes ambientais, financeiros e contra a ordem tributária.",
      ],
    },
    benefits: {
      title: "Nossa atuação criminal",
      items: [
        {
          title: "Disponibilidade 24h",
          description:
            "Plantão para flagrantes, audiências de custódia e habeas corpus urgentes.",
        },
        {
          title: "Experiência em júri",
          description:
            "Atuação estratégica em plenário com preparação meticulosa de teses defensivas.",
        },
        sharedBenefits.estrategia,
        {
          title: "Defesa empresarial penal",
          description:
            "Compliance penal e defesa de empresas em crimes econômicos e ambientais.",
        },
      ],
    },
    cases: {
      title: "Casos que atendemos",
      items: [
        "Inquéritos policiais e defesa pré-processual",
        "Audiência de custódia e liberdade provisória",
        "Tribunal do Júri",
        "Habeas corpus e mandados de segurança criminal",
        "Crimes financeiros e contra a ordem tributária",
        "Crimes ambientais e de colarinho branco",
        "Recursos para Tribunais Superiores",
      ],
    },
    faq: [
      {
        question: "Fui convocado para depor na delegacia. Devo ir sem advogado?",
        answer:
          "Nunca. O direito ao silêncio e à assistência de advogado é constitucional. Acompanhamos depoimentos para garantir que seus direitos sejam respeitados.",
      },
      {
        question: "O que é habeas corpus e quando pode ser impetrado?",
        answer:
          "É uma ação que protege a liberdade de locomoção contra ilegalidade ou abuso de poder. Pode ser impetrado a qualquer momento quando há constrangimento ilegal.",
      },
      {
        question: "Quanto tempo dura um processo criminal?",
        answer:
          "Varia enormemente. Casos simples podem levar meses; júris e recursos podem estender por anos. Definimos estratégia com expectativas realistas desde a consulta inicial.",
      },
    ],
    cta: {
      title: "Precisa de defesa criminal urgente?",
      description:
        "Nossa equipe está disponível 24 horas. Entre em contato agora para assistência imediata.",
    },
  }),
};

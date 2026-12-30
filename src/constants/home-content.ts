import {
  Shield,
  Clock,
  Award,
  Handshake,
  type LucideIcon,
} from "lucide-react";
import { getHomeFeaturedPracticeAreaSummaries } from "@/lib/practice-areas";
import { NAV_LINKS, OFFICE_INFO } from "@/constants/office-info";

export { OFFICE_INFO, NAV_LINKS };

export const HERO_CONTENT = {
  title: "A força da palavra a serviço do Direito.",
  intro:
    "Com sede em Manaus, a Gurgel Advogados une conhecimento jurídico, precisão na argumentação e firmeza na defesa dos interesses de seus clientes, com ética, responsabilidade e compromisso.",
  ctaPrimary: "Agendar consulta",
  trustBadges: [
    "Atendimento confidencial",
    "Equipe inscrita na OAB/AM",
    "Sede em Manaus/AM",
  ],
} as const;

export interface Differential {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const DIFFERENTIALS: Differential[] = [
  {
    icon: Award,
    title: "Atuação técnica",
    description:
      "Análise jurídica fundamentada nas quatro áreas divulgadas no site, com estratégia definida conforme o caso concreto.",
  },
  {
    icon: Shield,
    title: "Sigilo Absoluto",
    description:
      "Tratamos cada caso com discrição e confidencialidade, protegendo seus dados e sua reputação.",
  },
  {
    icon: Clock,
    title: "Agilidade Estratégica",
    description:
      "Prazos monitorados em tempo real. Consulte o andamento do seu caso pelo site, sem necessidade de login.",
  },
  {
    icon: Handshake,
    title: "Atendimento Humanizado",
    description:
      "Atendimento direto com advogados do escritório, em Manaus e por canais digitais quando adequado ao caso.",
  },
];

export const PRACTICE_AREAS = getHomeFeaturedPracticeAreaSummaries();

export interface TeamMember {
  name: string;
  role: string;
  oab: string;
  specialty: string;
  initials: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Dra. Luciana Cláudia Maia de Oliveira Gurgel",
    role: "Advogada",
    oab: "OAB/AM 13.292",
    specialty:
      "Atuação consultiva e contenciosa em demandas cíveis, empresariais, familiares e consumeristas.",
    initials: "LG",
  },
  {
    name: "Dra. Rafaela de Medeiros Pinto Gurgel",
    role: "Advogada",
    oab: "OAB/AM 16.745",
    specialty:
      "Atuação consultiva e contenciosa em demandas cíveis, empresariais, familiares e consumeristas.",
    initials: "RG",
  },
  {
    name: "Dr. Gabriel Maia de Oliveira Gurgel",
    role: "Advogado",
    oab: "OAB/AM 20.705",
    specialty:
      "Atuação consultiva e contenciosa em demandas cíveis, empresariais, familiares e consumeristas.",
    initials: "GG",
  },
];

/**
 * Métricas legado/demo — não exibidas na home (`StatsSection` desligada).
 * Mantidas apenas para referência interna até o escritório publicar dados auditáveis.
 */
export const STATS = [
  { value: "-", label: "Anos de experiência (confirmar)" },
  { value: "-", label: "Clientes atendidos (confirmar)" },
  { value: "-", label: "Taxa de êxito (não publicar sem base)" },
  { value: "3", label: "Advogados no site institucional" },
] as const;

export const FAQ_ITEMS = [
  {
    question: "A primeira consulta é realmente gratuita?",
    answer:
      "Sim. A primeira consulta tem duração de até 40 minutos e serve para entendermos seu caso, avaliarmos a viabilidade jurídica e apresentarmos as possíveis estratégias, sem compromisso.",
  },
  {
    question: "Como funciona o acompanhamento do meu processo?",
    answer:
      "Utilize a Consulta de andamento no site com seu CPF ou CNPJ e o número do processo informado pelo escritório. A consulta é pública e não exige login.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "Aceitamos honorários fixos, por êxito, mensalidades para consultoria e parcelamento em casos específicos. Tudo formalizado em contrato com transparência total.",
  },
  {
    question: "Atendem clientes de outras cidades ou estados?",
    answer:
      "Atendemos em Manaus/AM e, conforme a natureza do caso, podemos atender em outras localidades, inclusive por videoconferência. A forma de atuação é definida na consulta inicial.",
  },
  {
    question: "Quanto tempo leva para iniciar meu caso?",
    answer:
      "Após a consulta inicial e formalização contratual, iniciamos as providências acordadas. Em situações urgentes, avaliamos medidas no prazo mais breve possível.",
  },
  {
    question: "O conteúdo do site substitui uma consulta com advogado?",
    answer:
      "Não. Publicações, FAQs e orientações na triagem são informativas e não substituem análise individual nem constituem garantia de resultado.",
  },
] as const;

export const FAQ_LEGAL_NOTICE =
  "As respostas acima são orientações gerais. Para decisões sobre o seu caso, agende a consulta inicial ou entre em contato pelos canais oficiais.";

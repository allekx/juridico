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
    "Resposta em 24h",
    "3.000+ clientes",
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
    title: "Experiência Comprovada",
    description:
      "Mais de duas décadas de atuação em casos de alta complexidade nos tribunais estaduais e federais.",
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
      "Cada cliente tem um advogado dedicado. Sem call centers, sem respostas automáticas.",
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

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
  caseType: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marcos Oliveira",
    role: "CEO, Tech Solutions Ltda",
    content:
      "O escritório conduziu nossa reestruturação societária com precisão técnica e prazos impecáveis. Recomendo sem hesitar para qualquer empresa que busca segurança jurídica.",
    rating: 5,
    caseType: "Direito Empresarial",
  },
  {
    name: "Ana Paula Ribeiro",
    role: "Empresária",
    content:
      "Fui atendida com respeito e clareza em um momento muito difícil. A equipe explicou cada etapa do processo e me manteve informada o tempo todo.",
    rating: 5,
    caseType: "Direito de Família",
  },
  {
    name: "Carlos Mendes",
    role: "Diretor de RH",
    content:
      "Reduzimos em 40% as ações trabalhistas após a consultoria preventiva do escritório. Parceria de longo prazo que faz diferença no nosso negócio.",
    rating: 5,
    caseType: "Direito Trabalhista",
  },
];

export const STATS = [
  { value: "25+", label: "Anos de experiência" },
  { value: "3.200+", label: "Clientes atendidos" },
  { value: "94%", label: "Taxa de êxito" },
  { value: "3", label: "Advogados" },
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
      "Sim. Atuamos em todo o território nacional, com correspondentes em todos os estados. Consultas podem ser realizadas por videoconferência.",
  },
  {
    question: "Quanto tempo leva para iniciar meu caso?",
    answer:
      "Após a consulta inicial e assinatura do contrato, iniciamos as providências em até 48 horas úteis. Em urgências, atuamos no mesmo dia.",
  },
] as const;

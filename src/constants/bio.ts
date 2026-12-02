import { OFFICE_INFO } from "@/constants/office-info";

const WHATSAPP_CHAT = "Olá! Gostaria de falar com a equipe do Gurgel Advogados.";
const WHATSAPP_SCHEDULE =
  "Olá! Gostaria de agendar uma consulta jurídica.";

function whatsappHref(message: string) {
  return `https://wa.me/${OFFICE_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const BIO_COPY = {
  tagline: "Advocacia estratégica, compromisso e confiança.",
  follow: "Acompanhe-nos",
  domain: "gurgeladvogados.com",
} as const;

export const BIO_LINKS = {
  whatsapp: whatsappHref(WHATSAPP_CHAT),
  home: "/",
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    OFFICE_INFO.address
  )}`,
  schedule: whatsappHref(WHATSAPP_SCHEDULE),
  instagram: OFFICE_INFO.instagramUrl,
} as const;

export const BIO_CARDS = [
  {
    id: "whatsapp",
    title: "WhatsApp",
    description: "Fale diretamente com nossa equipe.",
    href: BIO_LINKS.whatsapp,
    external: true,
    icon: "whatsapp" as const,
  },
  {
    id: "trabalho",
    title: "Conheça nosso trabalho",
    description: "Conheça nossa atuação e soluções jurídicas.",
    href: BIO_LINKS.home,
    external: false,
    icon: "scale" as const,
  },
  {
    id: "localizacao",
    title: "Localização",
    description: "Encontre nosso escritório.",
    href: BIO_LINKS.maps,
    external: true,
    icon: "pin" as const,
  },
  {
    id: "agenda",
    title: "Agende sua consulta",
    description: "Agende um atendimento com nossa equipe.",
    href: BIO_LINKS.schedule,
    external: true,
    icon: "calendar" as const,
  },
] as const;

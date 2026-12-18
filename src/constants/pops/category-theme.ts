import {
  Landmark,
  Gavel,
  Heart,
  Briefcase,
  type LucideIcon,
} from "lucide-react";
import type { PopAreaSlug } from "@/types/pops";

export interface PopCategoryTheme {
  icon: LucideIcon;
  /** Classes Tailwind para card e acentos */
  accentBar: string;
  iconWrap: string;
  badge: string;
  hoverBorder: string;
}

export const POP_CATEGORY_THEME: Record<PopAreaSlug, PopCategoryTheme> = {
  previdenciario: {
    icon: Landmark,
    accentBar: "bg-[#082E6C]",
    iconWrap: "bg-[#082E6C]/10 text-[#082E6C]",
    badge: "bg-[#082E6C]/12 text-[#082E6C]",
    hoverBorder: "hover:border-[#082E6C]/35",
  },
  criminal: {
    icon: Gavel,
    accentBar: "bg-slate-800",
    iconWrap: "bg-slate-800/10 text-slate-800",
    badge: "bg-slate-200 text-slate-800",
    hoverBorder: "hover:border-slate-500/40",
  },
  familia: {
    icon: Heart,
    accentBar: "bg-[#E97377]",
    iconWrap: "bg-[#E97377]/12 text-[#c45c60]",
    badge: "bg-[#E97377]/15 text-[#b84e52]",
    hoverBorder: "hover:border-[#E97377]/45",
  },
  trabalhista: {
    icon: Briefcase,
    accentBar: "bg-amber-700",
    iconWrap: "bg-amber-700/10 text-amber-800",
    badge: "bg-amber-100 text-amber-900",
    hoverBorder: "hover:border-amber-600/40",
  },
};

export const POP_HUB_CATEGORY_ORDER: PopAreaSlug[] = [
  "previdenciario",
  "criminal",
  "familia",
  "trabalhista",
];
import { AreaBanner } from "./area-banner";
import { AreaDescription } from "./area-description";
import { AreaBenefits } from "./area-benefits";
import { AreaCases } from "./area-cases";
import { AreaFaq } from "./area-faq";
import { AreaCta } from "./area-cta";
import { AreaPrevidenciarioHub } from "./area-previdenciario-hub";
import type { BlogPostCard } from "@/types/blog";
import type { PracticeAreaDetail } from "@/types/practice-area";

interface PracticeAreaTemplateProps {
  area: PracticeAreaDetail;
  relatedPosts?: BlogPostCard[];
}

export function PracticeAreaTemplate({
  area,
  relatedPosts = [],
}: PracticeAreaTemplateProps) {
  const isPrevidenciario = area.slug === "previdenciario";

  return (
    <>
      <AreaBanner area={area} />
      <AreaDescription area={area} />
      {isPrevidenciario ? (
        <AreaPrevidenciarioHub relatedPosts={relatedPosts} />
      ) : null}
      <AreaBenefits area={area} />
      <AreaCases area={area} />
      <AreaFaq area={area} />
      <AreaCta area={area} />
    </>
  );
}

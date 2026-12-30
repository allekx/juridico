import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PracticeAreaTemplate } from "@/components/modules/site/practice-area";
import { PracticeAreaSchema } from "@/components/seo/practice-area-schema";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  localMetaDescription,
  practiceAreaKeywords,
  practiceAreaPageTitle,
} from "@/lib/seo/local";
import { getPublishedPosts } from "@/lib/blog/queries";
import { PREVIDENCIARIO_BLOG_TAG } from "@/constants/previdenciario-editorial";
import {
  getAllPracticeAreaSlugs,
  getPracticeAreaBySlug,
  isValidPracticeAreaSlug,
} from "@/lib/practice-areas";

interface PracticeAreaPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPracticeAreaSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PracticeAreaPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (!isValidPracticeAreaSlug(slug)) {
    return { title: "Área não encontrada" };
  }

  const area = getPracticeAreaBySlug(slug)!;

  return buildMetadata({
    title: practiceAreaPageTitle(area.title),
    description: localMetaDescription(area.metaDescription),
    path: `/areas-de-atuacao/${slug}`,
    keywords: practiceAreaKeywords(area.shortTitle),
  });
}

export default async function PracticeAreaPage({ params }: PracticeAreaPageProps) {
  const { slug } = await params;

  if (!isValidPracticeAreaSlug(slug)) {
    notFound();
  }

  const area = getPracticeAreaBySlug(slug);

  if (!area) {
    notFound();
  }

  let relatedPosts: Awaited<ReturnType<typeof getPublishedPosts>>["items"] = [];
  if (slug === "previdenciario") {
    try {
      const { items } = await getPublishedPosts({
        tag: PREVIDENCIARIO_BLOG_TAG,
        perPage: 6,
      });
      relatedPosts = items;
    } catch {
      relatedPosts = [];
    }
  }

  return (
    <>
      <PracticeAreaSchema area={area} />
      <PracticeAreaTemplate area={area} relatedPosts={relatedPosts} />
    </>
  );
}

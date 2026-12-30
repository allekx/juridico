import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { BlogPostCardComponent } from "@/components/modules/blog/blog-post-card";
import {
  PREVIDENCIARIO_BLOG_TAG,
  PREVIDENCIARIO_CONTENT_NOTICE,
  PREVIDENCIARIO_OFFICIAL_SOURCES,
  PREVIDENCIARIO_THEMATIC_CLUSTERS,
} from "@/constants/previdenciario-editorial";
import type { BlogPostCard } from "@/types/blog";

interface AreaPrevidenciarioHubProps {
  relatedPosts: BlogPostCard[];
}

const INTERNAL_LINKS = [
  {
    label: "Blog jurídico (tag previdência)",
    href: `/blog?tag=${PREVIDENCIARIO_BLOG_TAG}`,
  },
  { label: "Triagem jurídica online", href: "/triagem" },
  { label: "Informações oficiais do escritório", href: "/informacoes-oficiais" },
  { label: "Perguntas frequentes na home", href: "/#faq" },
  { label: "Todas as áreas de atuação", href: "/areas-de-atuacao" },
] as const;

export function AreaPrevidenciarioHub({
  relatedPosts,
}: AreaPrevidenciarioHubProps) {
  return (
    <section
      className="border-y border-border/60 bg-muted/20 ds-section-sm"
      aria-labelledby="prev-hub-title"
    >
      <div className="ds-container">
        <div className="mx-auto max-w-3xl">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-gold">
            Guia temático
          </p>
          <h2
            id="prev-hub-title"
            className="mt-3 font-display text-2xl font-semibold text-foreground md:text-3xl"
          >
            Direito Previdenciário em Manaus e no Brasil
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
            O Gurgel Advogados atua em demandas previdenciárias com análise de
            contribuições, benefícios junto ao INSS, revisões e recursos. Abaixo,
            um mapa dos temas mais buscados por segurados  cada pedido exige
            requisitos próprios e documentação compatível com o benefício
            pretendido.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-2">
          {PREVIDENCIARIO_THEMATIC_CLUSTERS.map((cluster) => (
            <article
              key={cluster.id}
              className="flex flex-col border border-border/70 bg-card p-6 md:p-8"
            >
              <h3 className="font-display text-lg font-semibold text-foreground">
                {cluster.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {cluster.summary}
              </p>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-muted-foreground">
                {cluster.topics.map((topic) => (
                  <li key={topic} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {topic}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-display text-lg font-semibold">
              Fontes oficiais
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Consulte sempre legislação e orientações atualizadas nos órgãos
              competentes.
            </p>
            <ul className="mt-4 space-y-3">
              {PREVIDENCIARIO_OFFICIAL_SOURCES.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    className="inline-flex items-start gap-2 text-sm text-primary underline-offset-4 hover:underline"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-70" />
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold">
              No site do escritório
            </h3>
            <ul className="mt-4 space-y-2">
              {INTERNAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {link.label}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {relatedPosts.length > 0 ? (
          <div className="mx-auto mt-14 max-w-5xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="font-display text-lg font-semibold">
                Artigos no blog
              </h3>
              <Link
                href={`/blog?tag=${PREVIDENCIARIO_BLOG_TAG}`}
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Ver todos com tag previdência
              </Link>
            </div>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((post) => (
                <li key={post.id}>
                  <BlogPostCardComponent post={post} />
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mx-auto mt-14 max-w-3xl text-center text-sm text-muted-foreground">
            Publicações sobre previdência serão listadas aqui conforme forem
            publicadas no{" "}
            <Link
              href="/blog"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              blog jurídico
            </Link>
            . Priorizamos artigos revisados pela equipe antes de ampliar o
            acervo.
          </p>
        )}

        <p className="mx-auto mt-12 max-w-3xl border border-border/60 bg-card/80 p-5 text-xs leading-relaxed text-muted-foreground md:text-sm">
          {PREVIDENCIARIO_CONTENT_NOTICE}
        </p>
      </div>
    </section>
  );
}
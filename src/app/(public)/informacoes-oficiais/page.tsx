import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { OFFICE_INFO } from "@/constants/office-info";
import { TEAM_MEMBERS } from "@/constants/home-content";
import { PRIMARY_PRACTICE_AREA_SLUG } from "@/constants/practice-areas";
import { SEO_DEFAULTS } from "@/constants/seo";
import { getAllPracticeAreas } from "@/lib/practice-areas";
import {
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from "@/lib/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { HOME_BREADCRUMB, LOCAL_SEO_KEYWORDS } from "@/lib/seo/local";

const PAGE_TITLE = "Informações Oficiais | Gurgel Advogados";
const PAGE_DESCRIPTION =
  "Conheça o Gurgel Advogados, escritório de advocacia em Manaus/AM. Consulte informações institucionais, áreas de atuação, equipe e canais oficiais de atendimento.";

export const metadata = buildMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/informacoes-oficiais",
  keywords: [
    "informações oficiais gurgel advogados",
    "escritório advocacia manaus",
    ...LOCAL_SEO_KEYWORDS,
  ],
  absoluteTitle: true,
});

const OFFICIAL_LINKS = [
  { label: "Página inicial", href: "/" },
  { label: "Áreas de atuação", href: "/areas-de-atuacao" },
  { label: "Blog jurídico", href: "/blog" },
  { label: "Triagem jurídica", href: "/triagem" },
  { label: "Consulta de andamento", href: "/consulta" },
  { label: "Links oficiais (bio)", href: "/bio" },
  { label: "Informações oficiais", href: "/informacoes-oficiais" },
  { label: "Contato na home", href: "/#contato" },
] as const;

function whatsappHref() {
  return `https://wa.me/${OFFICE_INFO.whatsapp}`;
}

export default function InformacoesOficiaisPage() {
  const areas = getAllPracticeAreas();

  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            title: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            path: "/informacoes-oficiais",
          }),
          buildBreadcrumbSchema([
            HOME_BREADCRUMB,
            {
              name: "Informações oficiais",
              path: "/informacoes-oficiais",
            },
          ]),
        ]}
      />

      <article className="ds-section">
        <div className="ds-container max-w-4xl">
          <header className="border-b border-border/50 pb-10">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-primary md:text-4xl">
              Informações Oficiais
            </h1>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              {OFFICE_INFO.name} · Manaus, Amazonas, Brasil
            </p>
          </header>

          <section className="mt-10 space-y-4" aria-labelledby="sec-identificacao">
            <h2
              id="sec-identificacao"
              className="font-display text-xl font-semibold text-foreground"
            >
              Identificação do escritório
            </h2>
            <dl className="grid gap-3 text-sm md:grid-cols-2 md:text-base">
              <div>
                <dt className="font-medium text-foreground">Nome</dt>
                <dd className="text-muted-foreground">{OFFICE_INFO.name}</dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Site oficial</dt>
                <dd>
                  <a
                    href="https://www.gurgeladvogados.com"
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    www.gurgeladvogados.com
                  </a>
                </dd>
              </div>
              <div className="md:col-span-2">
                <dt className="font-medium text-foreground">Endereço</dt>
                <dd className="text-muted-foreground">{OFFICE_INFO.address}</dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Telefone / WhatsApp</dt>
                <dd className="text-muted-foreground">
                  <a
                    href={whatsappHref()}
                    className="text-primary underline-offset-4 hover:underline"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {OFFICE_INFO.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">E-mail</dt>
                <dd>
                  <a
                    href={`mailto:${OFFICE_INFO.email}`}
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    {OFFICE_INFO.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Instagram</dt>
                <dd>
                  <a
                    href={OFFICE_INFO.instagramUrl}
                    className="text-primary underline-offset-4 hover:underline"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    @{OFFICE_INFO.instagram}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Horário (site)</dt>
                <dd className="text-muted-foreground">{OFFICE_INFO.hours}</dd>
              </div>
            </dl>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {SEO_DEFAULTS.defaultDescription}
            </p>
          </section>

          <section className="mt-12 space-y-4" aria-labelledby="sec-sobre">
            <h2
              id="sec-sobre"
              className="font-display text-xl font-semibold text-foreground"
            >
              Sobre o escritório
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              O {OFFICE_INFO.name} é um escritório de advocacia com sede em
              Manaus/AM. O atendimento jurídico divulgado neste site concentra-se
              em quatro áreas: Direito Previdenciário, Direito de Família, Direito
              Criminal e Direito Trabalhista, cada uma com página institucional
              própria.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              O Direito Previdenciário é uma das áreas em destaque no site
              público, com conteúdo dedicado a aposentadorias, benefícios junto
              ao INSS, revisões e recursos, sem prejuízo das demais especialidades
              listadas.
            </p>
          </section>

          <section className="mt-12 space-y-6" aria-labelledby="sec-areas">
            <h2
              id="sec-areas"
              className="font-display text-xl font-semibold text-foreground"
            >
              Áreas de atuação
            </h2>
            <ul className="space-y-4">
              {areas.map((area) => {
                const isPrimary = area.slug === PRIMARY_PRACTICE_AREA_SLUG;
                return (
                  <li
                    key={area.slug}
                    className="rounded-lg border border-border/60 bg-card p-5"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-semibold">
                        <Link
                          href={`/areas-de-atuacao/${area.slug}`}
                          className="text-primary underline-offset-4 hover:underline"
                        >
                          {area.title}
                        </Link>
                      </h3>
                      {isPrimary ? (
                        <Badge variant="secondary" className="text-2xs">
                          Área em destaque no site
                        </Badge>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {area.metaDescription}
                    </p>
                  </li>
                );
              })}
            </ul>
            <p className="text-sm">
              <Link
                href="/areas-de-atuacao"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                Ver todas as áreas de atuação
              </Link>
            </p>
          </section>

          <section className="mt-12 space-y-4" aria-labelledby="sec-equipe">
            <h2
              id="sec-equipe"
              className="font-display text-xl font-semibold text-foreground"
            >
              Equipe profissional
            </h2>
            <p className="text-sm text-muted-foreground">
              Profissionais identificados no site institucional:
            </p>
            <ul className="space-y-4">
              {TEAM_MEMBERS.map((member) => (
                <li
                  key={member.oab}
                  className="border-l-2 border-gold/40 pl-4"
                >
                  <h3 className="font-medium text-foreground">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {member.role} · {member.oab}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {member.specialty}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12 space-y-4" aria-labelledby="sec-contato">
            <h2
              id="sec-contato"
              className="font-display text-xl font-semibold text-foreground"
            >
              Atendimento e contato
            </h2>
            <ul className="list-inside list-disc space-y-2 text-sm text-muted-foreground md:text-base">
              <li>
                WhatsApp e telefone:{" "}
                <a
                  href={whatsappHref()}
                  className="text-primary underline-offset-4 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {OFFICE_INFO.phone}
                </a>
              </li>
              <li>
                E-mail:{" "}
                <a
                  href={`mailto:${OFFICE_INFO.email}`}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  {OFFICE_INFO.email}
                </a>
              </li>
              <li>Endereço: {OFFICE_INFO.address}</li>
              <li>
                Instagram:{" "}
                <a
                  href={OFFICE_INFO.instagramUrl}
                  className="text-primary underline-offset-4 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {OFFICE_INFO.instagramUrl}
                </a>
              </li>
            </ul>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Você pode iniciar contato pela{" "}
              <Link
                href="/triagem"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                triagem jurídica online
              </Link>
              . O envio de informações na triagem não garante contratação de
              serviços nem resultado em qualquer procedimento jurídico; serve
              para que a equipe analise o encaminhamento adequado.
            </p>
          </section>

          <section className="mt-12 space-y-4" aria-labelledby="sec-conteudos">
            <h2
              id="sec-conteudos"
              className="font-display text-xl font-semibold text-foreground"
            >
              Conteúdos e informações jurídicas
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              Artigos e orientações sobre as áreas de atuação do escritório estão
              no{" "}
              <Link
                href="/blog"
                className="font-medium text-primary underline-offset-4 hover:underline"
              >
                blog jurídico
              </Link>
              . Consulte as publicações mais recentes no site; os temas seguem as
              especialidades divulgadas (previdenciário, família, criminal e
              trabalhista).
            </p>
          </section>

          <section className="mt-12 space-y-4" aria-labelledby="sec-referencias">
            <h2
              id="sec-referencias"
              className="font-display text-xl font-semibold text-foreground"
            >
              Referências oficiais
            </h2>
            <nav aria-label="Links oficiais do site">
              <ul className="grid gap-2 sm:grid-cols-2">
                {OFFICIAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-primary underline-offset-4 hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p className="text-xs text-muted-foreground">
              Mapa do site:{" "}
              <a
                href="https://www.gurgeladvogados.com/sitemap.xml"
                className="underline-offset-4 hover:underline"
              >
                sitemap.xml
              </a>
              {" · "}
              Referência para assistentes:{" "}
              <a
                href="https://www.gurgeladvogados.com/llms.txt"
                className="underline-offset-4 hover:underline"
              >
                llms.txt
              </a>
            </p>
          </section>

          <footer className="mt-12 rounded-lg border border-border/60 bg-muted/30 p-6">
            <h2 className="sr-only">Aviso institucional</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              As informações disponibilizadas nesta página possuem caráter
              institucional e informativo. O conteúdo jurídico publicado pelo
              escritório não substitui a análise individualizada de cada
              situação nem constitui garantia de resultado.
            </p>
          </footer>
        </div>
      </article>
    </>
  );
}
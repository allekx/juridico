import { BrandMark } from "@/components/layout/brand-mark";
import { CaseStatusLookupForm } from "@/components/modules/portal/case-status-lookup-form";
import { buildMetadata } from "@/lib/seo/metadata";
import { LOCAL_SEO_KEYWORDS } from "@/lib/seo/local";

export const metadata = buildMetadata({
  title: "Consulta de andamento",
  description:
    "Consulta de andamento processual do Gurgel Advogados em Manaus/AM. Informe CPF ou CNPJ e o número do caso, sem login.",
  path: "/consulta",
  keywords: ["consulta processual", "andamento processo", ...LOCAL_SEO_KEYWORDS],
});

export const revalidate = 3600;

export default function ConsultaAndamentoPage() {
  return (
    <section className="ds-section">
      <div className="ds-container py-12 md:py-16">
        <div className="mb-10 flex flex-col items-center gap-3 text-center">
          <BrandMark className="h-16" />
          <h1 className="font-display text-3xl font-semibold tracking-tight text-primary md:text-4xl">
            Consulta de andamento
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground md:text-base">
            Acompanhe a situação do seu caso de forma simples, sem necessidade de
            login ou cadastro.
          </p>
        </div>

        <CaseStatusLookupForm />
      </div>
    </section>
  );
}

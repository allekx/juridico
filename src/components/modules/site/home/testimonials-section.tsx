import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/constants/home-content";
import { SectionHeader } from "./section-header";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/motion";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < rating ? "fill-gold text-gold" : "fill-white/10 text-white/10"
          }`}
          strokeWidth={0}
        />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const [featured, ...others] = TESTIMONIALS;

  return (
    <section id="depoimentos" className="site-dark site-grain ds-section scroll-mt-24">
      <div className="ds-container">
        <Reveal variant="fade-up">
          <SectionHeader
            dark
            number="04"
            overline="Depoimentos"
            title="A confiança de quem já passou por aqui"
            description="Relatos de clientes que encontraram segurança jurídica, clareza e resultados."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal variant="fade-right" delay={100}>
            <article className="border border-white/[0.08] bg-white/[0.02] p-10 transition-premium hover:border-white/[0.12] md:p-12">
              <StarRating rating={featured.rating} />
              <blockquote className="mt-8 font-display text-2xl font-medium leading-[1.45] text-[hsl(var(--site-dark-foreground))] md:text-3xl">
                &ldquo;{featured.content}&rdquo;
              </blockquote>
              <div className="site-gold-line my-8" />
              <p className="font-medium text-[hsl(var(--site-dark-foreground))]">
                {featured.name}
              </p>
              <p className="mt-1 text-sm text-[hsl(var(--site-dark-foreground)/0.5)]">
                {featured.role}
              </p>
              <p className="mt-3 text-[0.68rem] uppercase tracking-[0.16em] text-gold">
                {featured.caseType}
              </p>
            </article>
          </Reveal>

          <StaggerGroup className="flex flex-col gap-8" stagger={120}>
            {others.map((testimonial, index) => (
              <StaggerItem key={testimonial.name} index={index}>
                <article className="flex flex-1 flex-col border border-white/[0.06] p-8 transition-premium hover:border-white/10">
                  <StarRating rating={testimonial.rating} />
                  <blockquote className="mt-5 flex-1 text-sm leading-[1.85] text-[hsl(var(--site-dark-foreground)/0.75)]">
                    &ldquo;{testimonial.content}&rdquo;
                  </blockquote>
                  <div className="mt-6 border-t border-white/[0.06] pt-5">
                    <p className="text-sm font-medium text-[hsl(var(--site-dark-foreground))]">
                      {testimonial.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[hsl(var(--site-dark-foreground)/0.45)]">
                      {testimonial.caseType}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

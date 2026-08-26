import { DIFFERENTIALS } from "@/constants/home-content";
import { SectionHeader } from "./section-header";
import { Reveal, StaggerGroup, StaggerItem, CountUp } from "@/components/shared/motion";

export function DifferentialsSection() {
  return (
    <section id="diferenciais" className="site-ivory ds-section scroll-mt-24">
      <div className="ds-container">
        <div className="grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <Reveal className="lg:sticky lg:top-28 lg:self-start" variant="fade-left">
            <SectionHeader
              align="left"
              number="01"
              overline="Nossa proposta"
              title="Excelência silenciosa, resultados consistentes"
              description="Combinamos rigor técnico, atendimento reservado e visão estratégica para conduzir demandas de alta complexidade."
            />
          </Reveal>

          <StaggerGroup className="divide-y divide-border/80 border-y border-border/80">
            {DIFFERENTIALS.map((item, index) => (
              <StaggerItem key={item.title} index={index}>
                <article className="group grid gap-6 py-10 transition-colors hover:bg-muted/30 md:grid-cols-[4rem_1fr] md:py-12">
                  <div className="flex flex-col gap-3">
                    <CountUp
                      value={String(index + 1).padStart(2, "0")}
                      padLength={2}
                      className="font-mono text-xs tracking-[0.2em] text-gold/70"
                    />
                    <item.icon
                      className="h-5 w-5 text-primary/70 transition-premium group-hover:text-gold"
                      strokeWidth={1.25}
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-sm leading-[1.85] text-muted-foreground md:text-base">
                      {item.description}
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

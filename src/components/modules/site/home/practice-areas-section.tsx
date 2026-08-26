import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getAllPracticeAreas } from "@/lib/practice-areas";
import { SectionHeader } from "./section-header";
import { Reveal, StaggerGroup, StaggerItem, CountUp } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

export function PracticeAreasSection() {
  const areas = getAllPracticeAreas();

  return (
    <section
      id="areas"
      className="site-dark site-grain ds-section scroll-mt-24"
    >
      <div className="ds-container">
        <Reveal variant="fade-up">
          <SectionHeader
            dark
            number="02"
            overline="Especialidades"
            title="Áreas de atuação"
            description="Equipe multidisciplinar preparada para demandas complexas, com visão estratégica e foco em resultados mensuráveis."
          />
        </Reveal>

        <StaggerGroup className="grid gap-px bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {areas.map((area, index) => {
            const Icon = area.icon;
            return (
              <StaggerItem key={area.slug} index={index}>
                <Link
                  href={`/areas-de-atuacao/${area.slug}`}
                  className="group flex min-h-[15rem] flex-col bg-[hsl(var(--site-dark))] p-8 transition-premium hover:bg-white/[0.03]"
                >
                  <CountUp
                    value={String(index + 1).padStart(2, "0")}
                    padLength={2}
                    className="font-mono text-xs tracking-[0.2em] text-gold/50"
                  />
                  <Icon
                    className="mt-8 h-5 w-5 text-gold/80 transition-premium group-hover:scale-110 group-hover:text-gold"
                    strokeWidth={1.25}
                  />
                  <h3 className="mt-6 font-display text-xl font-medium text-[hsl(var(--site-dark-foreground))]">
                    {area.shortTitle}
                  </h3>
                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-[1.75] text-[hsl(var(--site-dark-foreground)/0.5)]">
                    {area.banner.subtitle}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-gold">
                    Explorar
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <Reveal className="mt-14 text-center" delay={200}>
          <Link
            href="/areas-de-atuacao"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-none border-white/15 bg-transparent px-10 uppercase tracking-[0.14em] text-[hsl(var(--site-dark-foreground))] transition-premium hover:bg-white/5 hover:text-[hsl(var(--site-dark-foreground))]"
            )}
          >
            Ver todas as áreas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

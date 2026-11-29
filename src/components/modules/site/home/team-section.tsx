import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TEAM_MEMBERS } from "@/constants/home-content";
import { SectionHeader } from "./section-header";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/motion";

export function TeamSection() {
  return (
    <section id="equipe" className="site-ivory ds-section scroll-mt-24">
      <div className="ds-container">
        <Reveal variant="fade-up">
          <SectionHeader
            number="03"
            overline="Corpo jurídico"
            title="Advogados especialistas"
            description="Equipe do escritório inscrita na OAB/AM, com atendimento próximo e atuação em Manaus e em todo o Brasil, inclusive por videoconferência."
          />
        </Reveal>

        <StaggerGroup className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, index) => (
            <StaggerItem key={member.name} index={index}>
              <article className="group border border-border/70 bg-card p-8 transition-premium hover:border-gold/30 hover:shadow-premium hover:-translate-y-1">
                <div className="mb-8 flex items-start justify-between">
                  <div className="flex h-16 w-16 items-center justify-center border border-gold/25 bg-primary/[0.03] transition-premium group-hover:border-gold/50">
                    <span className="font-display text-xl font-medium text-primary">
                      {member.initials}
                    </span>
                  </div>
                  <span className="font-mono text-[0.65rem] tracking-wider text-muted-foreground">
                    {member.oab}
                  </span>
                </div>

                <h3 className="font-display text-xl font-medium">{member.name}</h3>
                <p className="mt-2 text-[0.68rem] uppercase tracking-[0.18em] text-gold">
                  {member.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {member.specialty}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal className="mt-14 text-center" delay={150}>
          <Link
            href="#contato"
            className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.16em] text-primary transition-premium hover:gap-3 hover:text-gold"
          >
            Agendar com um especialista
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { HERO_CONTENT, OFFICE_INFO } from "@/constants/home-content";
import { CountUp } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="site-dark site-grain relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_0%,hsl(var(--gold)/0.14),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,hsl(var(--site-dark))_85%)]" />
      <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

      <div className="ds-container relative flex min-h-[calc(100vh-7rem)] flex-col justify-center py-16 md:min-h-[calc(100vh-6.5rem)] md:py-24 lg:py-28">
        <div className="grid items-end gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">
          <div className="max-w-3xl">
            <div className="site-hero-in site-hero-in-delay-1 mb-8 flex items-center gap-4">
              <span className="h-px w-12 bg-gold/70" />
              <p className="site-label">{HERO_CONTENT.overline}</p>
            </div>

            <h1 className="site-hero-in site-hero-in-delay-2 site-editorial-title text-balance text-[hsl(var(--site-dark-foreground))]">
              {HERO_CONTENT.title}
            </h1>

            <p className="site-hero-in site-hero-in-delay-3 mt-8 max-w-xl text-base leading-[1.85] text-[hsl(var(--site-dark-foreground)/0.62)] md:text-lg">
              {HERO_CONTENT.subtitle}
            </p>

            <div className="site-hero-in site-hero-in-delay-4 mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/triagem"
                className={cn(
                  buttonVariants({ variant: "premium", size: "xl" }),
                  "rounded-none px-10 uppercase tracking-[0.14em] transition-premium hover:translate-y-[-1px]"
                )}
              >
                {HERO_CONTENT.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#areas"
                className={cn(
                  buttonVariants({ variant: "outline", size: "xl" }),
                  "rounded-none border-white/15 bg-transparent px-10 uppercase tracking-[0.14em] text-[hsl(var(--site-dark-foreground))] transition-premium hover:bg-white/5 hover:text-[hsl(var(--site-dark-foreground))]"
                )}
              >
                {HERO_CONTENT.ctaSecondary}
              </Link>
            </div>
          </div>

          <div className="site-hero-in site-hero-in-delay-5 hidden lg:block">
            <div className="border border-white/[0.08] bg-white/[0.02] p-10 backdrop-blur-[2px] transition-premium hover:border-white/[0.12]">
              <p className="site-label">Compromisso</p>
              <blockquote className="mt-6 font-display text-[2rem] font-medium leading-[1.35] text-[hsl(var(--site-dark-foreground))]">
                &ldquo;Estratégia, discrição e dedicação integral em cada
                demanda.&rdquo;
              </blockquote>

              <div className="site-gold-line my-8" />

              <div className="grid grid-cols-3 gap-6">
                {HERO_CONTENT.trustBadges.map((badge) => (
                  <div key={badge}>
                    <p className="text-[0.62rem] uppercase leading-relaxed tracking-[0.14em] text-[hsl(var(--site-dark-foreground)/0.5)]">
                      {badge}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 grid grid-cols-2 gap-px bg-white/[0.08]">
                <div className="bg-[hsl(var(--site-dark))] p-6">
                  <CountUp
                    value="25+"
                    className="font-display text-5xl font-medium text-gold"
                  />
                  <p className="mt-2 text-[0.62rem] uppercase tracking-[0.18em] text-[hsl(var(--site-dark-foreground)/0.45)]">
                    Anos
                  </p>
                </div>
                <div className="bg-[hsl(var(--site-dark))] p-6">
                  <CountUp
                    value="94%"
                    className="font-display text-5xl font-medium text-gold"
                  />
                  <p className="mt-2 text-[0.62rem] uppercase tracking-[0.18em] text-[hsl(var(--site-dark-foreground)/0.45)]">
                    Êxito
                  </p>
                </div>
              </div>

              <Button
                asChild
                variant="premium"
                className="mt-8 w-full rounded-none uppercase tracking-[0.12em] transition-premium hover:translate-y-[-1px]"
                size="lg"
              >
                <a href={`tel:${OFFICE_INFO.phone.replace(/\D/g, "")}`}>
                  <Phone className="h-4 w-4" />
                  {OFFICE_INFO.phone}
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="site-hero-in site-hero-in-delay-5 mt-16 flex items-center gap-6 lg:mt-24">
          <span className="site-scroll-hint text-[0.62rem] uppercase tracking-[0.22em] text-[hsl(var(--site-dark-foreground)/0.35)]">
            Scroll
          </span>
          <span className="h-px flex-1 max-w-32 bg-gradient-to-r from-gold/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}

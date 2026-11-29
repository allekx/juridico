import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CountUp } from "@/components/shared/motion";
import { BRAND } from "@/constants/brand";
import { HERO_CONTENT, STATS } from "@/constants/home-content";
import { cn } from "@/lib/utils";

const HERO_IMAGE_ALT =
  "Advogada conduzindo consulta jurídica presencial em escritório elegante — Gurgel Advogados";

/**
 * Mobile: do menu até o topo da foto — topo e ponta do brasão encostam nessas bordas.
 * Desktop: coluna esquerda espelhada.
 */
function HeroOrnamentalBrasao({ variant }: { variant: "mobile" | "desktop" }) {
  if (variant === "mobile") {
    return (
      <div
        className="pointer-events-none absolute inset-y-0 -right-4 z-0 aspect-[3/2] w-auto sm:-right-6 lg:hidden"
        aria-hidden
      >
        <Image
          src={BRAND.assets.brasaoOrnamentalCoral}
          alt=""
          fill
          sizes="100vw"
          className="object-fill opacity-[0.55] mix-blend-lighten"
        />
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute bottom-0 left-0 top-0 z-[2] hidden aspect-[3/2] h-full max-h-full w-auto lg:block"
      aria-hidden
    >
      <Image
        src={BRAND.assets.brasaoOrnamentalCoral}
        alt=""
        fill
        sizes="80vh"
        className="-scale-x-100 object-cover object-left-bottom opacity-[0.30] mix-blend-lighten"
      />
    </div>
  );
}

/** Métricas discretas — alinhadas sob a foto do hero. */
function HeroStats({ className }: { className?: string }) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/[0.08] pt-5 sm:grid-cols-4 sm:gap-x-4",
        className
      )}
    >
      {STATS.map((stat) => (
        <li key={stat.label} className="min-w-0">
          <CountUp
            value={stat.value}
            className="font-display text-xl font-medium tracking-tight text-gold/75 md:text-[1.35rem]"
          />
          <p className="mt-1.5 text-[0.58rem] uppercase leading-snug tracking-[0.16em] text-[hsl(var(--site-dark-foreground)/0.38)]">
            {stat.label}
          </p>
        </li>
      ))}
    </ul>
  );
}

/**
 * Luz de estúdio: clarão crema no canto superior direito, preenchimento azul
 * e vinheta nas bordas. Sem mancha de cor nem orbe borrado.
 */
function HeroAmbientLight() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_62%_at_88%_-6%,hsl(var(--site-dark-foreground)/0.16),transparent_46%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_58%_at_78%_38%,hsl(217_38%_36%/0.42),transparent_64%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_140%_110%_at_42%_48%,transparent_46%,hsl(217_86%_8%/0.42)_100%)]" />
    </div>
  );
}

function HeroImage({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div
        className="pointer-events-none absolute -left-3 top-0 h-full w-full border border-gold/30 lg:-top-3"
        aria-hidden
      />
      <div className="relative aspect-[16/10] overflow-hidden bg-primary/20 shadow-premium">
        <Image
          src={BRAND.assets.heroConsulta}
          alt={HERO_IMAGE_ALT}
          width={1672}
          height={941}
          priority
          className="h-full w-full object-cover object-[center_35%]"
          sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 45vw, 560px"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[hsl(var(--site-dark))] via-transparent to-transparent opacity-50" />
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="site-dark site-grain relative overflow-hidden">
      <HeroAmbientLight />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,transparent_0%,hsl(var(--site-dark))_92%)]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full max-w-[min(92%,52rem)] bg-gradient-to-r from-[hsl(var(--site-dark))] via-[hsl(var(--site-dark)/0.92)] to-transparent sm:max-w-[min(88%,48rem)] lg:hidden" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] hidden w-[22%] bg-gradient-to-l from-[hsl(217_86%_10%/0.45)] to-transparent lg:block" />
      <HeroOrnamentalBrasao variant="desktop" />
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-[3] w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

      <div className="ds-container relative z-10 py-14 md:py-16 lg:py-16 xl:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16 xl:gap-20">
          <div className="relative z-10 flex max-w-2xl flex-col gap-0 lg:gap-12 lg:pb-1 lg:pl-8 xl:max-w-[36rem] xl:pl-12">
            <div className="relative -mt-14 pt-14 md:-mt-16 md:pt-16 lg:mt-0 lg:pt-0">
              <HeroOrnamentalBrasao variant="mobile" />
              <div className="relative z-10 flex flex-col gap-6 pb-8 md:gap-7 md:pb-10 lg:gap-8 lg:pb-0">
                <div className="site-hero-in site-hero-in-delay-1 flex items-center gap-4">
                  <span className="h-px w-12 bg-gold/70" />
                  <p className="site-label">{HERO_CONTENT.overline}</p>
                </div>

                <h1 className="site-hero-in site-hero-in-delay-2 site-editorial-title text-balance text-[hsl(var(--site-dark-foreground))] leading-[1.2] md:leading-[1.22] lg:leading-[1.28]">
                  {HERO_CONTENT.title}
                </h1>
              </div>
            </div>

            <HeroImage className="site-hero-in site-hero-in-delay-3 relative z-10 lg:hidden" />

            <HeroStats className="site-hero-in site-hero-in-delay-4 mt-8 lg:hidden" />

            <div className="site-hero-in site-hero-in-delay-4 mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 lg:mt-0">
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

          <div className="relative z-10 hidden flex-col gap-6 lg:flex">
            <HeroImage className="site-hero-in site-hero-in-delay-5" />
            <HeroStats className="site-hero-in site-hero-in-delay-5" />
          </div>
        </div>

        <div className="site-hero-in site-hero-in-delay-5 relative z-10 mt-12 flex items-center gap-6 lg:mt-10">
          <span className="site-scroll-hint text-[0.62rem] uppercase tracking-[0.22em] text-[hsl(var(--site-dark-foreground)/0.35)]">
            Scroll
          </span>
          <span className="h-px max-w-32 flex-1 bg-gradient-to-r from-gold/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}
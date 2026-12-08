import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BRAND } from "@/constants/brand";
import { HERO_CONTENT } from "@/constants/home-content";
import { cn } from "@/lib/utils";

const HERO_IMAGE_ALT =
  "Advogada conduzindo consulta jurídica presencial em escritório elegante, Gurgel Advogados";

/**
 * Grafismo oficial GURGELadv — AZUL (300ppi), atrás do texto no hero.
 */
function HeroOrnamentalBrasao({ variant }: { variant: "mobile" | "desktop" }) {
  const isMobile = variant === "mobile";

  return (
    <div
      className={cn(
        "site-hero-grafismo",
        isMobile
          ? "site-hero-grafismo--mobile lg:hidden"
          : "site-hero-grafismo--desktop hidden lg:block"
      )}
      aria-hidden
    >
      <div
        className={cn(
          "absolute inset-0",
          !isMobile && "site-hero-grafismo__mirror"
        )}
      >
        <Image
          src={BRAND.assets.grafismoAzul}
          alt=""
          fill
          priority
          sizes={
            isMobile
              ? "(max-width: 1023px) 80vw, 0px"
              : "(min-width: 1024px) 56vw, 0px"
          }
          className="site-hero-grafismo__img"
        />
      </div>
    </div>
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
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden bg-primary/20 shadow-premium",
          "lg:max-h-[min(42vh,25.5rem)]",
          "xl:max-h-[min(44vh,27rem)]"
        )}
      >
        <Image
          src={BRAND.assets.heroConsulta}
          alt={HERO_IMAGE_ALT}
          width={1672}
          height={941}
          priority
          className="h-full w-full object-cover object-[center_35%]"
          sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 46vw, 600px"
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
      <HeroOrnamentalBrasao variant="mobile" />
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-[3] w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

      <div className="ds-container relative z-10 py-14 md:py-16 lg:py-16 xl:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-14 xl:gap-16">
          <div className="relative z-10 flex max-w-2xl flex-col gap-0 lg:gap-12 lg:pb-1 lg:pl-8 xl:max-w-[36rem] xl:pl-12">
            <div className="relative -mt-20 pt-20 md:-mt-[7.5rem] md:pt-[7.5rem] lg:mt-0 lg:pt-0">
              <div className="relative z-10 flex flex-col gap-6 pb-8 md:gap-7 md:pb-10 lg:gap-8 lg:pb-0">
                <h1 className="site-hero-in site-hero-in-delay-1 site-editorial-title text-balance text-[hsl(var(--site-dark-foreground))] leading-[1.2] md:leading-[1.22] lg:leading-[1.28]">
                  {HERO_CONTENT.title}
                </h1>
                <p className="site-hero-in site-hero-in-delay-2 max-w-xl text-sm leading-[1.85] text-[hsl(var(--site-dark-foreground)/0.68)] md:text-base">
                  {HERO_CONTENT.intro}
                </p>
              </div>
            </div>

            <HeroImage className="site-hero-in site-hero-in-delay-3 relative z-10 lg:hidden" />

            <div className="site-hero-in site-hero-in-delay-4 mt-8 lg:mt-0">
              <Link
                href="/triagem"
                className={cn(
                  buttonVariants({ variant: "premium", size: "xl" }),
                  "site-hero-cta-primary rounded-none px-10 uppercase tracking-[0.14em] transition-premium hover:translate-y-[-1px]"
                )}
              >
                {HERO_CONTENT.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="relative z-10 hidden w-full min-w-0 lg:block">
            <HeroImage className="site-hero-in site-hero-in-delay-5 w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
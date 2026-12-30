import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { OFFICE_INFO } from "@/constants/home-content";
import { Reveal } from "@/components/shared/motion";
import { cn } from "@/lib/utils";

export function CtaSection() {
  const whatsappUrl = `https://wa.me/${OFFICE_INFO.whatsapp}?text=${encodeURIComponent(
    "Olá! Gostaria de agendar uma consulta jurídica."
  )}`;

  return (
    <section className="ds-section-sm site-ivory">
      <div className="ds-container">
        <Reveal variant="scale" duration={850}>
          <div className="relative overflow-hidden border border-border/70 bg-primary px-8 py-14 md:px-16 md:py-20">
            <div className="absolute inset-0 site-grain opacity-50" />
            <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />

            <div className="relative mx-auto max-w-2xl text-center">
              <p className="site-label">Atendimento imediato</p>
              <h2 className="mt-5 font-display text-3xl font-medium leading-[1.2] text-primary-foreground md:text-4xl">
                Precisa de orientação jurídica agora?
              </h2>
              <p className="mt-5 text-base leading-[1.85] text-primary-foreground/65 md:text-lg">
                Agende a consulta inicial para análise preliminar do seu caso
                com advogados do escritório, conforme disponibilidade.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="#contato"
                  className={cn(
                    buttonVariants({ variant: "premium", size: "xl" }),
                    "rounded-none px-10 uppercase tracking-[0.14em] transition-premium hover:translate-y-[-1px]"
                  )}
                >
                  Agendar consulta
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "xl" }),
                    "rounded-none border-primary-foreground/20 bg-transparent px-10 uppercase tracking-[0.14em] text-primary-foreground transition-premium hover:bg-primary-foreground/10 hover:text-primary-foreground"
                  )}
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

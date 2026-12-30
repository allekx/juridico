import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_ITEMS, FAQ_LEGAL_NOTICE } from "@/constants/home-content";
import { SectionHeader } from "./section-header";
import { Reveal } from "@/components/shared/motion";

export function FaqSection() {
  return (
    <section id="faq" className="site-ivory ds-section scroll-mt-24">
      <div className="ds-container">
        <Reveal variant="fade-up">
          <SectionHeader
            number="04"
            overline="Dúvidas frequentes"
            title="Perguntas e respostas"
            description="Esclarecemos as principais dúvidas antes da sua consulta."
          />
        </Reveal>

        <Reveal variant="fade-up" delay={120}>
          <div className="mx-auto max-w-3xl border border-border/70 bg-card">
            <Accordion type="single" collapsible className="w-full">
              {FAQ_ITEMS.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`item-${index}`}
                  className="border-border/60 px-6 transition-colors hover:bg-muted/20 md:px-8"
                >
                  <AccordionTrigger className="py-6 font-display text-base font-medium text-foreground transition-premium hover:no-underline md:text-lg">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-sm leading-[1.85] text-muted-foreground md:text-base">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <p className="border-t border-border/60 px-6 py-5 text-xs leading-relaxed text-muted-foreground md:px-8 md:text-sm">
              {FAQ_LEGAL_NOTICE}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

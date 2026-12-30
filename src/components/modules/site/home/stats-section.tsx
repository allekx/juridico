/** Não usado na home pública — métricas devem ser comprováveis antes de exibir. */
import { STATS } from "@/constants/home-content";
import { StaggerGroup, StaggerItem, CountUp } from "@/components/shared/motion";

export function StatsSection() {
  return (
    <section className="border-b border-white/[0.06] bg-[hsl(var(--site-dark))] py-12 md:py-14">
      <div className="ds-container">
        <StaggerGroup className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {STATS.map((stat, index) => (
            <StaggerItem
              key={stat.label}
              index={index}
              className={`text-center ${
                index > 0 ? "md:border-l md:border-white/[0.06]" : ""
              }`}
            >
              <CountUp
                value={stat.value}
                className="font-display text-4xl font-medium text-gold md:text-5xl"
              />              <p className="mx-auto mt-2 max-w-[8rem] text-[0.65rem] uppercase leading-relaxed tracking-[0.16em] text-[hsl(var(--site-dark-foreground)/0.45)]">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

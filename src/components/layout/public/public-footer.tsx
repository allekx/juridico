import Link from "next/link";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";
import { OFFICE_INFO, NAV_LINKS } from "@/constants/office-info";
import {
  PRACTICE_AREA_SLUGS,
  PRACTICE_AREAS_DATA,
} from "@/constants/practice-areas";
import { OfficeLogo } from "@/components/layout/public/office-logo";

export function PublicFooter() {
  return (
    <footer className="site-dark border-t border-white/[0.06]">
      <div className="site-gold-line" />

      <div className="ds-container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-16">
          <div className="lg:col-span-1">
            <OfficeLogo onDark />
            <p className="mt-6 max-w-xs text-sm leading-[1.85] text-[hsl(var(--site-dark-foreground)/0.55)]">
              {OFFICE_INFO.name}, escritório de advocacia em {OFFICE_INFO.city}/
              {OFFICE_INFO.state}. Atuação estratégica em demandas complexas,
              com rigor técnico e atendimento reservado.
            </p>
          </div>

          <div>
            <h4 className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Navegação
            </h4>
            <ul className="mt-6 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch={false}
                    className="text-sm text-[hsl(var(--site-dark-foreground)/0.55)] transition-colors hover:text-[hsl(var(--site-dark-foreground))]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/consulta"
                  prefetch={false}
                  className="text-sm text-[hsl(var(--site-dark-foreground)/0.55)] transition-colors hover:text-[hsl(var(--site-dark-foreground))]"
                >
                  Consulta de andamento
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Especialidades
            </h4>
            <ul className="mt-6 space-y-3">
              {PRACTICE_AREA_SLUGS.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`/areas-de-atuacao/${slug}`}
                    prefetch={false}
                    className="text-sm text-[hsl(var(--site-dark-foreground)/0.55)] transition-colors hover:text-[hsl(var(--site-dark-foreground))]"
                  >
                    {PRACTICE_AREAS_DATA[slug].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold">
              Contato
            </h4>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3 text-sm text-[hsl(var(--site-dark-foreground)/0.55)]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  strokeWidth={1.25}
                />
                {OFFICE_INFO.address}
              </li>
              <li>
                <a
                  href={`tel:${OFFICE_INFO.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-3 text-sm text-[hsl(var(--site-dark-foreground)/0.55)] transition-colors hover:text-[hsl(var(--site-dark-foreground))]"
                >
                  <Phone className="h-4 w-4 text-gold" strokeWidth={1.25} />
                  {OFFICE_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${OFFICE_INFO.email}`}
                  className="flex items-center gap-3 text-sm text-[hsl(var(--site-dark-foreground)/0.55)] transition-colors hover:text-[hsl(var(--site-dark-foreground))]"
                >
                  <Mail className="h-4 w-4 text-gold" strokeWidth={1.25} />
                  {OFFICE_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={OFFICE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-[hsl(var(--site-dark-foreground)/0.55)] transition-colors hover:text-[hsl(var(--site-dark-foreground))]"
                >
                  <Instagram className="h-4 w-4 text-gold" strokeWidth={1.25} />
                  @{OFFICE_INFO.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="my-12 h-px bg-white/[0.06]" />

        <div className="flex flex-col items-center justify-between gap-4 text-center text-xs uppercase tracking-[0.12em] text-[hsl(var(--site-dark-foreground)/0.35)] sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {OFFICE_INFO.name}. Todos os direitos
            reservados.
          </p>
          <div className="flex flex-wrap justify-center gap-6 sm:justify-end">
            <Link
              href="/privacidade"
              prefetch={false}
              className="transition-colors hover:text-[hsl(var(--site-dark-foreground))]"
            >
              Privacidade
            </Link>
            <Link
              href="/termos"
              prefetch={false}
              className="transition-colors hover:text-[hsl(var(--site-dark-foreground))]"
            >
              Termos
            </Link>
            <Link
              href="/lgpd/exclusao-dados"
              prefetch={false}
              className="transition-colors hover:text-[hsl(var(--site-dark-foreground))]"
            >
              LGPD
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

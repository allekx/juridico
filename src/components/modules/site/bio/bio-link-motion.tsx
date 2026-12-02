"use client";

import Link from "next/link";
import {
  CalendarDays,
  ChevronRight,
  Instagram,
  Linkedin,
  MapPin,
  Scale,
} from "lucide-react";
import { BIO_CARDS, BIO_COPY, BIO_LINKS } from "@/constants/bio";
import { cn } from "@/lib/utils";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/motion";

type BioIcon = (typeof BIO_CARDS)[number]["icon"];

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="currentColor"
    >
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10.1 10.1 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 13.99c-.24.67-1.18 1.22-1.93 1.38-.51.11-1.18.2-3.44-.74-2.89-1.2-4.75-4.13-4.89-4.32-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.08.99-2.37.24-.27.64-.39.99-.39.12 0 .23 0 .33.01.3.01.44.03.64.5.24.55.82 2 .89 2.15.07.15.12.32.02.52-.09.19-.14.32-.28.49-.14.16-.3.37-.42.49-.14.15-.28.31-.12.6.16.3.7 1.16 1.51 1.88 1.04.93 1.91 1.22 2.2 1.36.28.14.45.12.62-.07.16-.19.7-.81.89-1.09.19-.28.37-.23.62-.14.26.09 1.63.77 1.91.91.28.14.46.21.53.33.07.12.07.69-.17 1.36z" />
    </svg>
  );
}

function CardIcon({ name }: { name: BioIcon }) {
  const className = "h-[1.15rem] w-[1.15rem] text-[var(--bio-crema)]";
  if (name === "whatsapp") return <WhatsAppGlyph className={className} />;
  if (name === "scale") return <Scale className={className} strokeWidth={1.7} />;
  if (name === "pin") return <MapPin className={className} strokeWidth={1.7} />;
  return <CalendarDays className={className} strokeWidth={1.7} />;
}

function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div className={cn("bio-ornament", className)} aria-hidden>
      <span className="bio-ornament-line" />
      <span className="bio-ornament-diamond" />
      <span className="bio-ornament-line" />
    </div>
  );
}

export function BioLinkMotion() {
  return (
    <>
      <Reveal
        as="div"
        className="bio-brand-after"
        variant="fade-up"
        immediate
        delay={90}
        duration={620}
      >
        <OrnamentDivider className="bio-brand-rule" />
        <p className="bio-tagline">{BIO_COPY.tagline}</p>
      </Reveal>

      <StaggerGroup
        className="bio-cards"
        stagger={72}
        immediate
        delay={170}
      >
        {BIO_CARDS.map((card, index) => {
          const className = "bio-card";
          const inner = (
            <>
              <span className="bio-card-icon">
                <CardIcon name={card.icon} />
              </span>
              <span className="bio-card-copy">
                <span className="bio-card-title">{card.title}</span>
                <span className="bio-card-desc">{card.description}</span>
              </span>
              <ChevronRight
                className="bio-card-chevron"
                strokeWidth={2.2}
                aria-hidden
              />
            </>
          );

          const item = card.external ? (
            <a
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
            >
              {inner}
            </a>
          ) : (
            <Link href={card.href} prefetch={false} className={className}>
              {inner}
            </Link>
          );

          return (
            <StaggerItem key={card.id} index={index + 1}>
              {item}
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      <Reveal
        as="section"
        className="bio-social"
        aria-label={BIO_COPY.follow}
        variant="fade-up"
        immediate
        delay={420}
        duration={620}
      >
        <OrnamentDivider />
        <p className="bio-social-title">{BIO_COPY.follow}</p>
        <div className="bio-social-row">
          <a
            href={BIO_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram do Gurgel Advogados"
            className="bio-social-link"
          >
            <Instagram strokeWidth={1.6} />
          </a>
          <span className="bio-social-link bio-social-link--static" aria-hidden>
            <Linkedin strokeWidth={1.6} />
          </span>
        </div>
      </Reveal>

      <Reveal
        as="p"
        className="bio-domain"
        variant="fade-in"
        immediate
        delay={520}
        duration={560}
      >
        {BIO_COPY.domain}
      </Reveal>
    </>
  );
}
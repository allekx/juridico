"use client";

import { useActionState } from "react";
import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";
import { contactAction } from "@/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { FormField } from "@/components/shared/forms/form-field";
import { OFFICE_INFO } from "@/constants/office-info";
import {
  PRACTICE_AREA_SLUGS,
  PRACTICE_AREAS_DATA,
} from "@/constants/practice-areas";
import { ConsentCheckbox } from "@/components/modules/lgpd/consent-checkbox";
import { SectionHeader } from "./section-header";
import { Reveal } from "@/components/shared/motion";
import type { ActionResult } from "@/types/auth";

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Endereço",
    value: OFFICE_INFO.address,
  },
  {
    icon: Phone,
    label: "Telefone",
    value: OFFICE_INFO.phone,
    href: `tel:${OFFICE_INFO.phone.replace(/\D/g, "")}`,
  },
  {
    icon: Mail,
    label: "E-mail",
    value: OFFICE_INFO.email,
    href: `mailto:${OFFICE_INFO.email}`,
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: `@${OFFICE_INFO.instagram}`,
    href: OFFICE_INFO.instagramUrl,
  },
  {
    icon: Clock,
    label: "Horário",
    value: OFFICE_INFO.hours,
  },
];

export function ContactSection() {
  const [state, formAction, isPending] = useActionState<
    ActionResult | null,
    FormData
  >(contactAction, null);

  if (state?.success) {
    return (
      <section id="contato" className="ds-section scroll-mt-24">
        <div className="ds-container">
          <Card variant="premium" className="mx-auto max-w-lg text-center">
            <CardContent className="p-10">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
                <Mail className="h-6 w-6 text-success" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-2xl font-semibold">
                Mensagem enviada!
              </h3>
              <p className="mt-2 text-muted-foreground">
                Recebemos seu contato e retornaremos em até 24 horas úteis.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="contato" className="site-dark site-grain ds-section scroll-mt-24">
      <div className="ds-container">
        <Reveal variant="fade-up">
          <SectionHeader
            dark
            number="06"
            overline="Fale conosco"
            title="Entre em contato"
            description="Preencha o formulário e nossa equipe retornará em até 24 horas úteis."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-20">
          <Reveal className="space-y-8 lg:col-span-2" variant="fade-left" delay={100}>
            {CONTACT_INFO.map((info) => (
              <div key={info.label} className="flex gap-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/10">
                  <info.icon
                    className="h-4 w-4 text-gold"
                    strokeWidth={1.25}
                  />
                </div>
                <div>
                  <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[hsl(var(--site-dark-foreground)/0.45)]">
                    {info.label}
                  </p>
                  {info.href ? (
                    <a
                      href={info.href}
                      target={
                        info.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        info.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="mt-1 block text-sm leading-relaxed text-[hsl(var(--site-dark-foreground)/0.75)] transition-colors hover:text-gold"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm leading-relaxed text-[hsl(var(--site-dark-foreground)/0.75)]">
                      {info.value}
                    </p>
                  )}
                </div>
              </div>
            ))}

            <div className="border border-white/[0.08] bg-white/[0.02] p-6">
              <p className="text-sm font-medium text-[hsl(var(--site-dark-foreground))]">
                Consulta inicial
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[hsl(var(--site-dark-foreground)/0.55)]">
                Presencial ou por videoconferência, com total confidencialidade.
              </p>
            </div>
          </Reveal>

          <Reveal variant="fade-right" delay={180} className="lg:col-span-3">
          <Card
            variant="elevated"
            className="relative overflow-hidden rounded-none border-white/[0.14] bg-[hsl(var(--site-dark-foreground))] text-foreground shadow-[0_28px_72px_-32px_hsl(217_86%_6%/0.65)] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-gold/45 before:to-transparent"
          >
            <CardContent className="p-8 md:p-10">
              <form action={formAction} className="site-contact-form space-y-5">
                {state?.error && (
                  <div
                    className="rounded-md border border-destructive/20 bg-destructive/5 p-3 text-sm text-destructive"
                    role="alert"
                  >
                    {state.error}
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Nome completo" htmlFor="name" required>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Seu nome"
                      required
                      disabled={isPending}
                    />
                  </FormField>

                  <FormField label="Telefone" htmlFor="phone" required>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="(11) 99999-9999"
                      required
                      disabled={isPending}
                    />
                  </FormField>
                </div>

                <FormField label="E-mail" htmlFor="email" required>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="seu@email.com"
                    required
                    disabled={isPending}
                  />
                </FormField>

                <FormField
                  label="Área de interesse"
                  htmlFor="area"
                  required
                >
                  <select
                    id="area"
                    name="area"
                    required
                    disabled={isPending}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background transition-colors hover:border-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 [&>option]:bg-background [&>option]:text-foreground"
                    defaultValue=""
                  >
                    <option value="" disabled className="text-muted-foreground">
                      Selecione uma área
                    </option>
                    {PRACTICE_AREA_SLUGS.map((slug) => (
                      <option
                        key={slug}
                        value={PRACTICE_AREAS_DATA[slug].title}
                      >
                        {PRACTICE_AREAS_DATA[slug].title}
                      </option>
                    ))}
                    <option value="Outra">Outra</option>
                  </select>
                </FormField>

                <FormField label="Mensagem" htmlFor="message" required>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Descreva brevemente sua necessidade jurídica..."
                    rows={4}
                    required
                    disabled={isPending}
                  />
                </FormField>

                <ConsentCheckbox
                  id="contact-consent"
                  name="consent"
                  disabled={isPending}
                  showMarketing
                  className="border-primary/12 bg-primary/[0.04]"
                />

                <Button
                  type="submit"
                  size="lg"
                  variant="premium"
                  className="w-full rounded-none uppercase tracking-[0.12em] sm:w-auto"
                  disabled={isPending}
                >
                  {isPending ? "Enviando..." : "Enviar mensagem"}
                </Button>
              </form>
            </CardContent>
          </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

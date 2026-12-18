"use client";

import { Printer } from "lucide-react";
import type { PopAttendanceStatus } from "@prisma/client";
import { POP_ATTENDANCE_STATUS_LABELS } from "@/constants/pops/attendance-status";
import { POP_CHECKLIST_STATUS_LABELS } from "@/constants/pops/checklist-status";
import { isPopChecklistItemReceived } from "@/constants/pops/checklist-status";
import { getVisibleFields } from "@/lib/pops/flow/evaluate";
import { parseMultiSelectValue } from "@/lib/pops/answers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PopChecklistItemView } from "@/components/modules/pops/session/pop-checklist-panel";
import { PopContentValidationBanner } from "@/components/modules/pops/pop-content-validation-banner";
import type { PopAnswersMap, PopFlowDefinition } from "@/types/pop-flow";

export type PopReportClient = {
  name: string;
  cpfCnpj: string | null;
  email: string | null;
  phone: string | null;
  city: string | null;
  state: string | null;
} | null;

interface PopSessionReportProps {
  procedureTitle: string;
  areaTitle: string;
  client: PopReportClient;
  completedAt: Date | string | null;
  authorName: string;
  flow: PopFlowDefinition;
  answers: PopAnswersMap;
  checklist: PopChecklistItemView[];
  versionLabel?: string;
  attendanceStatus?: PopAttendanceStatus;
}

function formatAnswer(
  value: string,
  type: string,
  options?: { value: string; label: string }[]
) {
  if (!value) return "-";
  if (type === "yes_no") {
    return value === "sim" ? "Sim" : value === "nao" ? "Nao" : value;
  }
  if (type === "multi_select") {
    const keys = parseMultiSelectValue(value);
    return keys
      .map((k) => options?.find((o) => o.value === k)?.label ?? k)
      .join(", ");
  }
  return value;
}

function formatDateTime(value: Date | string | null) {
  if (!value) return "-";
  return new Date(value).toLocaleString("pt-BR");
}

export function PopSessionReport({
  procedureTitle,
  areaTitle,
  client,
  completedAt,
  authorName,
  flow,
  answers,
  checklist,
  versionLabel,
  attendanceStatus,
}: PopSessionReportProps) {
  const receivedDocs = checklist.filter((c) =>
    isPopChecklistItemReceived(c.status)
  );
  const pendingDocs = checklist.filter(
    (c) => !isPopChecklistItemReceived(c.status)
  );

  const observationKeys = [
    "observacoes_atendimento",
    "client_obs_contato",
    "proximos_passos_internos",
  ];
  const observationAnswers = observationKeys
    .map((key) => {
      const field = flow.steps
        .flatMap((s) => s.fields ?? [])
        .find((f) => f.key === key);
      const value = answers[key]?.trim();
      if (!value) return null;
      return { label: field?.label ?? key, value };
    })
    .filter(Boolean) as { label: string; value: string }[];

  function handlePrint() {
    window.print();
  }

  return (
    <div className="pop-report space-y-6">
      <PopContentValidationBanner meta={flow.meta} />
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <div>
          <p className="text-sm text-muted-foreground">{areaTitle}</p>
          <h2 className="text-xl font-semibold">{procedureTitle}</h2>
        </div>
        <Button type="button" onClick={handlePrint}>
          <Printer className="h-4 w-4" />
          Imprimir / PDF
        </Button>
      </div>

      <Card className="print:border-0 print:shadow-none">
        <CardHeader className="border-b print:px-0">
          <CardTitle className="text-lg">Relatorio do atendimento</CardTitle>
          <p className="text-sm text-muted-foreground print:text-black">
            {attendanceStatus
              ? `Status: ${POP_ATTENDANCE_STATUS_LABELS[attendanceStatus]} | `
              : ""}
            Responsavel: {authorName} | Realizado em:{" "}
            {formatDateTime(completedAt)}
            {versionLabel ? ` | Versao do roteiro: ${versionLabel}` : ""}
          </p>
        </CardHeader>
        <CardContent className="space-y-8 pt-6 print:px-0">
          <section>
            <h3 className="mb-3 font-semibold">Dados do cliente</h3>
            {client ? (
              <dl className="grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">Nome</dt>
                  <dd className="font-medium">{client.name}</dd>
                </div>
                {client.cpfCnpj ? (
                  <div>
                    <dt className="text-muted-foreground">CPF/CNPJ</dt>
                    <dd className="font-medium">{client.cpfCnpj}</dd>
                  </div>
                ) : null}
                {client.email ? (
                  <div>
                    <dt className="text-muted-foreground">E-mail</dt>
                    <dd className="font-medium">{client.email}</dd>
                  </div>
                ) : null}
                {client.phone ? (
                  <div>
                    <dt className="text-muted-foreground">Telefone</dt>
                    <dd className="font-medium">{client.phone}</dd>
                  </div>
                ) : null}
                {client.city || client.state ? (
                  <div>
                    <dt className="text-muted-foreground">Local</dt>
                    <dd className="font-medium">
                      {[client.city, client.state].filter(Boolean).join(" / ")}
                    </dd>
                  </div>
                ) : null}
              </dl>
            ) : (
              <p className="text-sm text-muted-foreground">
                Cliente nao vinculado. Nome informado no roteiro:{" "}
                {answers.client_nome?.trim() || "-"}
              </p>
            )}
          </section>

          <section>
            <h3 className="mb-2 font-semibold">Area e procedimento</h3>
            <p className="text-sm">
              <span className="text-muted-foreground">Area: </span>
              {areaTitle}
            </p>
            <p className="text-sm">
              <span className="text-muted-foreground">Procedimento: </span>
              {procedureTitle}
            </p>
            {flow.meta.relevantInfo ? (
              <p className="mt-2 text-sm text-muted-foreground whitespace-pre-wrap">
                {flow.meta.relevantInfo}
              </p>
            ) : null}
          </section>

          {flow.meta.attentionPoints.length > 0 ? (
            <section>
              <h3 className="mb-3 font-semibold">Pontos de atencao</h3>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {flow.meta.attentionPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          ) : null}

          {flow.steps
            .filter((s) => s.kind !== "review" && s.kind !== "checklist")
            .map((step) => {
              const fields = getVisibleFields(step.fields, answers).filter(
                (f) => !observationKeys.includes(f.key)
              );
              if (!fields.length) return null;

              return (
                <section key={step.id}>
                  <h3 className="mb-3 font-semibold">{step.title}</h3>
                  <dl className="space-y-3 text-sm">
                    {fields.map((field) => (
                      <div key={field.key}>
                        <dt className="text-muted-foreground">{field.label}</dt>
                        <dd className="mt-0.5 whitespace-pre-wrap font-medium">
                          {formatAnswer(
                            answers[field.key] ?? "",
                            field.type,
                            field.options
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              );
            })}

          {checklist.length > 0 ? (
            <>
              <section>
                <h3 className="mb-3 font-semibold">Documentos recebidos</h3>
                {receivedDocs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Nenhum.</p>
                ) : (
                  <DocTable items={receivedDocs} />
                )}
              </section>
              <section>
                <h3 className="mb-3 font-semibold">Documentos pendentes</h3>
                {pendingDocs.length === 0 ? (
                  <p className="text-sm text-muted-foreground">Nenhum.</p>
                ) : (
                  <DocTable items={pendingDocs} />
                )}
              </section>
            </>
          ) : null}

          {observationAnswers.length > 0 ? (
            <section>
              <h3 className="mb-3 font-semibold">Observacoes</h3>
              <dl className="space-y-3 text-sm">
                {observationAnswers.map((row) => (
                  <div key={row.label}>
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="mt-0.5 whitespace-pre-wrap font-medium">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}

function DocTable({ items }: { items: PopChecklistItemView[] }) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b text-left text-muted-foreground">
          <th className="pb-2">Item</th>
          <th className="pb-2">Status</th>
          <th className="pb-2">Obs.</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id} className="border-b border-border/50">
            <td className="py-2 pr-2">{item.label}</td>
            <td className="py-2 pr-2">
              {POP_CHECKLIST_STATUS_LABELS[item.status]}
            </td>
            <td className="py-2">{item.notes ?? "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
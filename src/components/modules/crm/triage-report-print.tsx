import { EMPTY_VALUE } from "@/constants/copy";
import { OFFICE_INFO } from "@/constants/office-info";
import { getTriageAreaTitle } from "@/lib/triage/report";
import type { CrmLeadTriageDetail } from "@/types/crm";

interface TriageReportPrintProps {
  triage: CrmLeadTriageDetail;
  leadName: string;
  leadEmail: string | null;
  leadPhone: string | null;
}

function formatDateTime(value: Date | string | null | undefined) {
  if (!value) return EMPTY_VALUE;
  return new Date(value).toLocaleString("pt-BR");
}

export function TriageReportPrint({
  triage,
  leadName,
  leadEmail,
  leadPhone,
}: TriageReportPrintProps) {
  const areaTitle = getTriageAreaTitle(triage.practiceAreaSlug);
  const local =
    [triage.city, triage.state].filter(Boolean).join(" / ") || EMPTY_VALUE;

  return (
    <article className="triage-print-document text-[11pt] leading-relaxed text-black">
      <header className="border-b border-black/20 pb-4">
        <p className="text-xs uppercase tracking-widest text-black/70">
          {OFFICE_INFO.name}
        </p>
        <h1 className="mt-1 text-xl font-semibold">Relatorio de triagem juridica</h1>
        <dl className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-black/60">Area</dt>
            <dd className="font-medium">{areaTitle}</dd>
          </div>
          <div>
            <dt className="text-black/60">Concluida em</dt>
            <dd>{formatDateTime(triage.completedAt)}</dd>
          </div>
        </dl>
      </header>

      <section className="mt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide">Contato</h2>
        <dl className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-black/60">Nome</dt>
            <dd>{leadName}</dd>
          </div>
          <div>
            <dt className="text-black/60">Telefone</dt>
            <dd>{leadPhone ?? EMPTY_VALUE}</dd>
          </div>
          <div>
            <dt className="text-black/60">E-mail</dt>
            <dd>{leadEmail ?? EMPTY_VALUE}</dd>
          </div>
          <div>
            <dt className="text-black/60">CPF/CNPJ</dt>
            <dd>{triage.cpfCnpj ?? EMPTY_VALUE}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-black/60">Local</dt>
            <dd>{local}</dd>
          </div>
        </dl>
      </section>

      <section className="mt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide">
          Respostas da triagem
        </h2>
        <ul className="mt-2 space-y-2 text-sm">
          {triage.answers.map((answer) => (
            <li key={`${answer.questionLabel}-${answer.answer}`}>
              <span className="font-medium">{answer.questionLabel}:</span>{" "}
              {answer.answer}
            </li>
          ))}
        </ul>
      </section>

      {triage.additionalNotes?.trim() ? (
        <section className="mt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide">
            Observacoes
          </h2>
          <p className="mt-2 whitespace-pre-wrap text-sm">{triage.additionalNotes}</p>
        </section>
      ) : null}

      {triage.lawyerName ? (
        <section className="mt-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide">
            Advogado indicado
          </h2>
          <p className="mt-2 text-sm font-medium">{triage.lawyerName}</p>
          {triage.lawyerOab ? (
            <p className="text-sm text-black/70">{triage.lawyerOab}</p>
          ) : null}
        </section>
      ) : null}

      <section className="mt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide">
          Documentos anexados
        </h2>
        {triage.documents.length === 0 ? (
          <p className="mt-2 text-sm text-black/70">Nenhum documento enviado.</p>
        ) : (
          <ul className="mt-2 list-disc pl-5 text-sm">
            {triage.documents.map((doc) => (
              <li key={doc.id}>{doc.fileName}</li>
            ))}
          </ul>
        )}
      </section>

      <footer className="mt-10 border-t border-black/15 pt-3 text-xs text-black/50">
        Documento gerado em {formatDateTime(new Date())} — uso interno do escritorio.
      </footer>
    </article>
  );
}
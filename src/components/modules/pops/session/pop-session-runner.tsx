"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import {
  completePopSessionAction,
  savePopSessionFieldsAction,
  setPopSessionStepAction,
} from "@/actions/pops/session";
import { PopChecklistPanel } from "@/components/modules/pops/session/pop-checklist-panel";
import type { PopChecklistItemView } from "@/components/modules/pops/session/pop-checklist-panel";
import { PopClientPicker } from "@/components/modules/pops/session/pop-client-picker";
import { PopFieldRenderer } from "@/components/modules/pops/session/pop-field-renderer";
import { PopProgressPanel } from "@/components/modules/pops/session/pop-progress-panel";
import { getVisibleFields } from "@/lib/pops/flow/evaluate";
import { computePopProgress } from "@/lib/pops/flow/progress";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heading } from "@/components/ui/typography";
import type { PopAnswersMap, PopFlowDefinition } from "@/types/pop-flow";

interface PopSessionRunnerProps {
  sessionId: string;
  procedureTitle: string;
  flow: PopFlowDefinition;
  initialStepIndex: number;
  initialAnswers: PopAnswersMap;
  checklistItems: PopChecklistItemView[];
  clientId: string | null;
  clientName: string | null;
}

export function PopSessionRunner({
  sessionId,
  procedureTitle,
  flow,
  initialStepIndex,
  initialAnswers,
  checklistItems,
  clientId,
  clientName,
}: PopSessionRunnerProps) {
  const router = useRouter();
  const [stepIndex, setStepIndex] = useState(initialStepIndex);
  const [answers, setAnswers] = useState<PopAnswersMap>(initialAnswers);
  const [linkedClientId, setLinkedClientId] = useState(clientId);
  const [linkedClientName, setLinkedClientName] = useState(clientName);
  const [error, setError] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const [pending, startTransition] = useTransition();

  const step = flow.steps[stepIndex];

  useEffect(() => {
    setStepIndex(initialStepIndex);
  }, [initialStepIndex]);

  useEffect(() => {
    setLinkedClientId(clientId);
    setLinkedClientName(clientName);
  }, [clientId, clientName]);

  const progress = useMemo(
    () =>
      computePopProgress(flow, answers, checklistItems, stepIndex),
    [flow, answers, checklistItems, stepIndex]
  );

  const persistFields = useCallback(
    async (patch: PopAnswersMap) => {
      setSaveState("saving");
      try {
        await savePopSessionFieldsAction(sessionId, patch);
        setSaveState("saved");
        setTimeout(() => setSaveState("idle"), 1500);
      } catch {
        setSaveState("idle");
      }
    },
    [sessionId]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      void persistFields(answers);
    }, 900);
    return () => clearTimeout(timer);
  }, [answers, persistFields]);

  function handleClientLinked(data: {
    clientId: string;
    clientName: string;
    fields: PopAnswersMap;
  }) {
    setLinkedClientId(data.clientId);
    setLinkedClientName(data.clientName);
    setAnswers((prev) => {
      const next = { ...prev, ...data.fields };
      void persistFields(next);
      return next;
    });
  }

  function handleClientUnlinked() {
    setLinkedClientId(null);
    setLinkedClientName(null);
  }

  function handleFieldChange(key: string, value: string) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  function validateCurrentStep(): boolean {
    if (!step) return true;
    if (step.kind === "checklist" || step.kind === "review") return true;

    const visible = getVisibleFields(step.fields, answers);
    for (const field of visible) {
      if (!field.required) continue;
      if (!answers[field.key]?.trim()) {
        setError(`Preencha: ${field.label}`);
        return false;
      }
    }
    setError(null);
    return true;
  }

  function goToStep(nextIndex: number) {
    const next = flow.steps[nextIndex];
    if (!next) return;
    startTransition(async () => {
      await setPopSessionStepAction(sessionId, nextIndex, next.id);
      setStepIndex(nextIndex);
    });
  }

  function handleNext() {
    if (!validateCurrentStep()) return;
    if (stepIndex >= flow.steps.length - 1) return;
    goToStep(stepIndex + 1);
  }

  function handleBack() {
    if (stepIndex <= 0) return;
    goToStep(stepIndex - 1);
  }

  function handleComplete() {
    if (!validateCurrentStep()) return;
    startTransition(async () => {
      await savePopSessionFieldsAction(sessionId, answers);
      const result = await completePopSessionAction(sessionId);
      if (result.error) {
        setError(result.error);
        return;
      }
      router.refresh();
    });
  }

  if (!step) return null;

  return (
    <div className="space-y-6">

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground">{procedureTitle}</p>
          <Heading className="text-xl">{step.title}</Heading>
          {step.subtitle ? (
            <p className="mt-1 text-sm text-muted-foreground">{step.subtitle}</p>
          ) : null}
        </div>

        {saveState === "saving" ? (
          <p className="text-xs text-muted-foreground">Salvando...</p>
        ) : saveState === "saved" ? (
          <p className="text-xs text-muted-foreground">Salvo automaticamente</p>
        ) : null}

        {error ? <p className="text-sm text-destructive">{error}</p> : null}

        {step.kind === "client" ? (
          <PopClientPicker
            sessionId={sessionId}
            linkedClientId={linkedClientId}
            linkedClientName={linkedClientName}
            onClientLinked={handleClientLinked}
            onClientUnlinked={handleClientUnlinked}
          />
        ) : null}

        {step.kind === "fields" || step.kind === "client" ? (
          <Card>
            <CardContent className="space-y-4 p-5 pt-5">
              {getVisibleFields(step.fields, answers).map((field) => (
                <PopFieldRenderer
                  key={field.key}
                  field={field}
                  value={answers[field.key] ?? ""}
                  onChange={handleFieldChange}
                  clientId={linkedClientId}
                />
              ))}
            </CardContent>
          </Card>
        ) : null}

        {step.kind === "checklist" ? (
          <PopChecklistPanel sessionId={sessionId} items={checklistItems} />
        ) : null}

        {step.kind === "review" ? (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Conferencia final</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted-foreground">
              <p>
                Revise as respostas e o checklist antes de concluir. Apos finalizar,
                o relatorio ficara disponivel para impressao ou exportacao em PDF.
              </p>
              <ul className="list-inside list-disc space-y-1">
                <li>
                  {progress.answeredFields} de {progress.totalFields} campos
                  preenchidos
                </li>
                <li>
                  {progress.documentsReceived} documentos recebidos ou conferidos
                </li>
                <li>{progress.pendingCount} pendencias no checklist</li>
              </ul>
            </CardContent>
          </Card>
        ) : null}

        <div className="flex flex-wrap justify-between gap-2 pt-2 print:hidden">
          <Button
            type="button"
            variant="outline"
            disabled={stepIndex === 0 || pending}
            onClick={handleBack}
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Button>

          {step.kind === "review" ? (
            <Button type="button" disabled={pending} onClick={handleComplete}>
              {pending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Check className="h-4 w-4" />
              )}
              Concluir atendimento
            </Button>
          ) : (
            <Button type="button" disabled={pending} onClick={handleNext}>
              Proxima etapa
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <aside className="print:hidden">
        <PopProgressPanel {...progress} />
        <ol className="mt-4 space-y-1 text-xs text-muted-foreground">
          {flow.steps.map((s, i) => (
            <li
              key={s.id}
              className={
                i === stepIndex ? "font-medium text-foreground" : undefined
              }
            >
              {i + 1}. {s.title}
            </li>
          ))}
        </ol>
      </aside>
      </div>
    </div>
  );
}
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PopProgressPanelProps {
  stepCurrent: number;
  stepTotal: number;
  answeredFields: number;
  totalFields: number;
  documentsReceived: number;
  documentsApplicable: number;
  pendingCount: number;
  percent: number;
}

export function PopProgressPanel(props: PopProgressPanelProps) {
  return (
    <Card className="border-border/80">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Progresso</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div>
          <div className="mb-1 flex justify-between text-xs text-muted-foreground">
            <span>Conclusao</span>
            <span>{props.percent}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{ width: `${props.percent}%` }}
            />
          </div>
        </div>

        <dl className="space-y-2">
          <div className="flex justify-between gap-2">
            <dt className="text-muted-foreground">Etapa</dt>
            <dd className="font-medium">
              {props.stepCurrent} / {props.stepTotal}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-muted-foreground">Perguntas</dt>
            <dd className="font-medium">
              {props.answeredFields} / {props.totalFields}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-muted-foreground">Docs. recebidos</dt>
            <dd className="font-medium">
              {props.documentsReceived} / {props.documentsApplicable}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-muted-foreground">Pendencias</dt>
            <dd className="font-medium">{props.pendingCount}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
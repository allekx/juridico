import Link from "next/link";
import { notFound } from "next/navigation";
import { withPermission } from "@/lib/auth/guards";
import { prisma } from "@/lib/prisma/client";
import {
  createChecklistTemplateAction,
  createPopQuestionAction,
  createPopStepAction,
  reimportBuiltinToDraftVersionAction,
  updatePopVersionMetaAction,
} from "@/actions/pops/admin/versions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface PageProps {
  params: Promise<{ versionId: string }>;
}

const FIELD_TYPES = [
  "TEXT",
  "TEXTAREA",
  "DATE",
  "NUMBER",
  "MONEY",
  "YES_NO",
  "SELECT",
  "MULTI_SELECT",
  "CHECKBOX",
  "NOTE",
  "FILE",
] as const;

const STEP_KINDS = ["CLIENT", "FIELDS", "CHECKLIST", "REVIEW"] as const;

export default async function PopsAdminVersionPage({ params }: PageProps) {
  const user = await withPermission("pops:edit_content");
  const { versionId } = await params;

  const version = await prisma.popVersion.findFirst({
    where: { id: versionId, pop: { officeId: user.officeId } },
    include: {
      pop: { include: { category: { include: { area: true } } } },
      steps: {
        orderBy: { position: "asc" },
        include: {
          questions: { orderBy: { position: "asc" } },
          checklistItems: { orderBy: { position: "asc" } },
        },
      },
    },
  });

  if (!version) notFound();

  const updateMeta = updatePopVersionMetaAction.bind(null, versionId);
  const reimportBuiltin = reimportBuiltinToDraftVersionAction.bind(null, versionId);
  const addStep = createPopStepAction.bind(null, versionId);

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <Button variant="ghost" size="sm" asChild>
          <Link href={`/dashboard/pops/admin/procedures/${version.popId}`}>
            Voltar ao procedimento
          </Link>
        </Button>
        <h1 className="text-xl font-semibold">
          {version.pop.title} - v{version.version}
        </h1>
        <Badge variant="outline">{version.reviewStatus}</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Metadados</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <form action={updateMeta} className="space-y-3">
            <Textarea
              name="relevantInfo"
              placeholder="Informacoes relevantes"
              defaultValue={version.relevantInfo ?? ""}
            />
            <Textarea
              name="instructions"
              placeholder="Instrucoes do procedimento"
              defaultValue={version.pop.instructions ?? ""}
            />
            <Button type="submit" size="sm">
              Salvar metadados
            </Button>
          </form>
          {version.reviewStatus !== "PUBLISHED" ? (
            <form action={reimportBuiltin}>
              <Button type="submit" size="sm" variant="secondary">
                Reimportar modelo inicial (builtin)
              </Button>
            </form>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Nova etapa</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={addStep} className="grid gap-3 sm:grid-cols-3">
            <Input name="title" placeholder="Titulo da etapa" required />
            <Input name="stepKey" placeholder="chave (ex: etapa_x)" required />
            <select
              name="kind"
              className="flex h-10 rounded-md border border-input bg-background px-3 text-sm"
              defaultValue="FIELDS"
            >
              {STEP_KINDS.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
            <Button type="submit" className="sm:col-span-3">
              Adicionar etapa
            </Button>
          </form>
        </CardContent>
      </Card>

      {version.steps.map((step) => (
        <Card key={step.id}>
          <CardHeader>
            <CardTitle className="text-base">
              {step.position + 1}. {step.title}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                {step.stepKey} | {step.kind}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {step.questions.length > 0 ? (
              <ul className="space-y-2 text-sm">
                {step.questions.map((q) => (
                  <li key={q.id} className="rounded-md border p-3">
                    <p className="font-medium">{q.question}</p>
                    <p className="text-muted-foreground">
                      {q.fieldKey} | {q.fieldType}
                      {q.required ? " | obrigatoria" : ""}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">Sem perguntas.</p>
            )}

            <form
              action={createPopQuestionAction.bind(null, step.id)}
              className="grid gap-2 sm:grid-cols-4"
            >
              <Input name="fieldKey" placeholder="field_key" required />
              <Input name="question" placeholder="Pergunta" required className="sm:col-span-2" />
              <select
                name="fieldType"
                className="flex h-10 rounded-md border border-input bg-background px-3 text-sm"
                defaultValue="TEXT"
              >
                {FIELD_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 text-sm sm:col-span-2">
                <input type="checkbox" name="required" value="1" />
                Obrigatoria
              </label>
              <Button type="submit" size="sm" className="sm:col-span-2">
                Adicionar pergunta
              </Button>
            </form>

            {step.kind === "CHECKLIST" ? (
              <>
                <ul className="space-y-2 text-sm">
                  {step.checklistItems.map((c) => (
                    <li key={c.id} className="rounded-md border p-3">
                      {c.title}
                      {c.required ? " (obrigatorio)" : ""}
                    </li>
                  ))}
                </ul>
                <form
                  action={createChecklistTemplateAction.bind(null, step.id)}
                  className="flex flex-wrap gap-2"
                >
                  <Input name="title" placeholder="Item do checklist" required />
                  <Input name="catalogKey" placeholder="catalog_key opcional" />
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" name="required" value="1" />
                    Obrigatorio
                  </label>
                  <Button type="submit" size="sm">
                    Adicionar item
                  </Button>
                </form>
              </>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
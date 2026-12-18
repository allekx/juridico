"use server";

import { revalidatePath } from "next/cache";
import type { PopChecklistItemStatus } from "@prisma/client";
import { withPermission } from "@/lib/auth/guards";
import { prisma } from "@/lib/prisma/client";
import { clientRecordToAnswerPatch } from "@/lib/pops/client-field-patch";
import { auditPopUpdate } from "@/lib/pops/audit";
import type { PopAnswersMap } from "@/types/pop-flow";

async function assertSession(sessionId: string, officeId: string) {
  const session = await prisma.popAttendance.findFirst({
    where: { id: sessionId, officeId, status: "IN_PROGRESS" },
    select: {
      id: true,
      popVersionId: true,
      currentStep: true,
      currentStepId: true,
    },
  });
  if (!session) throw new Error("Sessao invalida ou ja concluida.");
  return session;
}

export async function searchPopClientsAction(query: string) {
  const user = await withPermission("pops:read");
  const q = query.trim();
  if (q.length < 2) return [];

  const clients = await prisma.client.findMany({
    where: {
      officeId: user.officeId,
      deletedAt: null,
      isActive: true,
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { email: { contains: q, mode: "insensitive" } },
        { cpfCnpj: { contains: q, mode: "insensitive" } },
        { phone: { contains: q, mode: "insensitive" } },
      ],
    },
    select: {
      id: true,
      name: true,
      cpfCnpj: true,
      email: true,
      phone: true,
      city: true,
      state: true,
    },
    orderBy: { name: "asc" },
    take: 20,
  });

  return clients;
}

export async function linkPopSessionClientAction(
  sessionId: string,
  clientId: string | null
) {
  const user = await withPermission("pops:write");
  await assertSession(sessionId, user.officeId);

  if (clientId) {
    const client = await prisma.client.findFirst({
      where: { id: clientId, officeId: user.officeId, deletedAt: null },
    });
    if (!client) return { error: "Cliente nao encontrado." };

    const fields = clientRecordToAnswerPatch(client);

    await prisma.$transaction([
      prisma.popAttendance.update({
        where: { id: sessionId },
        data: { clientId },
      }),
      ...Object.entries(fields).map(([fieldKey, answer]) =>
        prisma.popAnswer.upsert({
          where: {
            attendanceId_fieldKey: { attendanceId: sessionId, fieldKey },
          },
          create: {
            attendanceId: sessionId,
            fieldKey,
            answer: answer ?? "",
          },
          update: { answer: answer ?? "" },
        })
      ),
    ]);

    void auditPopUpdate(user, "Cliente vinculado ao atendimento POP", {
      attendanceId: sessionId,
      clientId,
    });

    revalidatePath(`/dashboard/pops/sessao/${sessionId}`);
    return {
      ok: true as const,
      clientName: client.name,
      fields,
    };
  } else {
    await prisma.popAttendance.update({
      where: { id: sessionId },
      data: { clientId: null },
    });
  }

  void auditPopUpdate(user, "Cliente vinculado ao atendimento POP", {
    attendanceId: sessionId,
    clientId: clientId ?? undefined,
  });

  revalidatePath(`/dashboard/pops/sessao/${sessionId}`);
  return { ok: true as const };
}

export async function savePopSessionFieldsAction(
  sessionId: string,
  fields: PopAnswersMap
) {
  const user = await withPermission("pops:write");
  const session = await assertSession(sessionId, user.officeId);

  const questionRows = await prisma.popQuestion.findMany({
    where: { step: { popVersionId: session.popVersionId } },
    select: { id: true, fieldKey: true },
  });
  const questionIdByKey = new Map(questionRows.map((q) => [q.fieldKey, q.id]));

  const entries = Object.entries(fields).filter(([, v]) => v !== undefined);
  if (entries.length === 0) return { ok: true };

  await prisma.$transaction(
    entries.map(([fieldKey, value]) =>
      prisma.popAnswer.upsert({
        where: {
          attendanceId_fieldKey: { attendanceId: sessionId, fieldKey },
        },
        create: {
          attendanceId: sessionId,
          fieldKey,
          questionId: questionIdByKey.get(fieldKey) ?? null,
          answer: value ?? "",
        },
        update: {
          answer: value ?? "",
          questionId: questionIdByKey.get(fieldKey) ?? null,
        },
      })
    )
  );

  revalidatePath(`/dashboard/pops/sessao/${sessionId}`);
  return { ok: true };
}

export async function updatePopChecklistItemAction(
  sessionId: string,
  itemId: string,
  data: { status?: PopChecklistItemStatus; notes?: string }
) {
  const user = await withPermission("pops:write");
  await assertSession(sessionId, user.officeId);

  const item = await prisma.popAttendanceChecklistStatus.findFirst({
    where: { id: itemId, attendanceId: sessionId },
  });
  if (!item) return { error: "Item nao encontrado." };

  await prisma.popAttendanceChecklistStatus.update({
    where: { id: itemId },
    data: {
      ...(data.status && { status: data.status }),
      ...(data.notes !== undefined && { observation: data.notes }),
    },
  });

  revalidatePath(`/dashboard/pops/sessao/${sessionId}`);
  return { ok: true };
}

export async function addPopChecklistItemAction(
  sessionId: string,
  label: string,
  description?: string
) {
  const user = await withPermission("pops:write");
  await assertSession(sessionId, user.officeId);

  await prisma.popAttendanceChecklistStatus.create({
    data: {
      attendanceId: sessionId,
      customLabel: label.trim(),
      status: "PENDING",
      observation: description?.trim() || null,
    },
  });

  revalidatePath(`/dashboard/pops/sessao/${sessionId}`);
  return { ok: true };
}

export async function setPopSessionStepAction(
  sessionId: string,
  stepIndex: number,
  stepId: string
) {
  const user = await withPermission("pops:write");
  await assertSession(sessionId, user.officeId);

  await prisma.popAttendance.update({
    where: { id: sessionId },
    data: { currentStep: stepIndex, currentStepId: stepId },
  });

  revalidatePath(`/dashboard/pops/sessao/${sessionId}`);
  return { ok: true };
}

export async function completePopSessionAction(sessionId: string) {
  const user = await withPermission("pops:write");
  const session = await prisma.popAttendance.findFirst({
    where: { id: sessionId, officeId: user.officeId, status: "IN_PROGRESS" },
  });
  if (!session) return { error: "Sessao invalida." };

  await prisma.popAttendance.update({
    where: { id: sessionId },
    data: { status: "COMPLETED", completedAt: new Date(), progress: 100 },
  });

  void auditPopUpdate(user, "Atendimento POP concluido", {
    attendanceId: sessionId,
  });

  revalidatePath(`/dashboard/pops/sessao/${sessionId}`);
  revalidatePath("/dashboard/pops");
  return { ok: true };
}

export async function seedPopSessionChecklist(
  officeId: string,
  sessionId: string,
  popVersionId: string
) {
  void officeId;
  const templates = await prisma.popChecklistItemTemplate.findMany({
    where: { step: { popVersionId } },
    orderBy: { position: "asc" },
  });
  if (templates.length === 0) return;

  const existing = await prisma.popAttendanceChecklistStatus.count({
    where: { attendanceId: sessionId },
  });
  if (existing > 0) return;

  await prisma.popAttendanceChecklistStatus.createMany({
    data: templates.map((t) => ({
      attendanceId: sessionId,
      checklistItemId: t.id,
      status: "PENDING" as const,
    })),
  });
}
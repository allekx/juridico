/**
 * Remove dados operacionais de teste (leads, CRM, kanban, documentos, agenda, tarefas, financeiro).
 * Mantem: escritorio, usuarios internos, advogados, status do kanban, blog, termos LGPD, depoimentos.
 *
 * Uso (PowerShell):
 *   $env:CONFIRM="RESET_OPERATIONAL_DATA"; npm run db:reset-operations -- --dry-run
 *   $env:CONFIRM="RESET_OPERATIONAL_DATA"; npm run db:reset-operations
 */

import { assertDatabaseEnv } from "./load-env";
import { PrismaClient } from "@prisma/client";
import { createClient } from "@supabase/supabase-js";
import { rm } from "fs/promises";
import path from "path";

assertDatabaseEnv();
const prisma = new PrismaClient();

const DOCUMENTS_BUCKET = "client-documents";
const TRIAGE_BUCKET = "triage-documents";

function usesSupabaseStorage(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

async function collectStoragePaths(officeId: string) {
  const [documents, triageDocs, contracts, payments] = await Promise.all([
    prisma.document.findMany({
      where: { officeId },
      select: { storagePath: true },
    }),
    prisma.triageDocument.findMany({
      where: { triage: { officeId } },
      select: { storagePath: true },
    }),
    prisma.contract.findMany({
      where: { officeId, storagePath: { not: null } },
      select: { storagePath: true },
    }),
    prisma.payment.findMany({
      where: { officeId, storagePath: { not: null } },
      select: { storagePath: true },
    }),
  ]);

  const paths = new Set<string>();
  for (const row of [...documents, ...triageDocs, ...contracts, ...payments]) {
    if (row.storagePath && !row.storagePath.startsWith("local:")) {
      paths.add(row.storagePath);
    }
  }
  return paths;
}

async function deleteLocalUploads() {
  const uploadsRoot = path.join(process.cwd(), "uploads");
  try {
    await rm(uploadsRoot, { recursive: true, force: true });
    console.log("Pasta local uploads/ removida.");
  } catch {
    /* ok se nao existir */
  }
}

async function deleteSupabaseObjects(paths: Set<string>) {
  if (!usesSupabaseStorage() || paths.size === 0) return;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );

  const byBucket = new Map<string, string[]>();
  for (const p of paths) {
    if (p.startsWith("triage/")) {
      const list = byBucket.get(TRIAGE_BUCKET) ?? [];
      list.push(p);
      byBucket.set(TRIAGE_BUCKET, list);
    } else {
      const list = byBucket.get(DOCUMENTS_BUCKET) ?? [];
      list.push(p);
      byBucket.set(DOCUMENTS_BUCKET, list);
    }
  }

  for (const [bucket, objectPaths] of byBucket) {
    const chunkSize = 50;
    for (let i = 0; i < objectPaths.length; i += chunkSize) {
      const chunk = objectPaths.slice(i, i + chunkSize);
      const { error } = await supabase.storage.from(bucket).remove(chunk);
      if (error) {
        console.warn(`[storage] ${bucket}:`, error.message);
      }
    }
    console.log(`Storage ${bucket}: ${objectPaths.length} arquivo(s) removido(s).`);
  }
}

async function resolveOfficeId(): Promise<string> {
  const slug = process.env.DEFAULT_OFFICE_SLUG;
  if (slug) {
    const office = await prisma.office.findUnique({
      where: { slug },
      select: { id: true, name: true },
    });
    if (office) {
      console.log(`Escritorio: ${office.name} (${office.id})`);
      return office.id;
    }
  }

  const office = await prisma.office.findFirst({
    where: { isActive: true },
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true },
  });

  if (!office) {
    throw new Error("Nenhum escritorio encontrado.");
  }

  console.log(`Escritorio: ${office.name} (${office.id})`);
  return office.id;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");

  if (!dryRun && process.env.CONFIRM !== "RESET_OPERATIONAL_DATA") {
    console.error(
      "Confirme com: CONFIRM=RESET_OPERATIONAL_DATA npm run db:reset-operations"
    );
    console.error(
      "Simule com: CONFIRM=RESET_OPERATIONAL_DATA npm run db:reset-operations -- --dry-run"
    );
    process.exit(1);
  }

  const officeId = await resolveOfficeId();

  const counts = {
    payments: await prisma.payment.count({ where: { officeId } }),
    installments: await prisma.installment.count({ where: { officeId } }),
    contracts: await prisma.contract.count({ where: { officeId } }),
    tasks: await prisma.task.count({ where: { officeId } }),
    appointments: await prisma.appointment.count({ where: { officeId } }),
    documents: await prisma.document.count({ where: { officeId } }),
    cases: await prisma.case.count({ where: { officeId } }),
    triageSessions: await prisma.triageSession.count({ where: { officeId } }),
    leads: await prisma.lead.count({ where: { officeId } }),
    clients: await prisma.client.count({ where: { officeId } }),
    notifications: await prisma.notification.count({
      where: { user: { officeId } },
    }),
    consents: await prisma.consentRecord.count({
      where: {
        officeId,
        subjectType: { in: ["LEAD", "VISITOR", "CLIENT"] },
      },
    }),
    deletionRequests: await prisma.dataDeletionRequest.count({
      where: { officeId },
    }),
    auditLogs: await prisma.auditLog.count({ where: { officeId } }),
    popAttendances: await prisma.popAttendance.count({ where: { officeId } }),
  };

  console.log(
    dryRun ? "\n[DRY RUN] Registros a remover:\n" : "\nRemovendo registros:\n"
  );
  console.table(counts);

  if (dryRun) {
    console.log("Nenhuma alteracao aplicada (dry-run).");
    return;
  }

  const storagePaths = await collectStoragePaths(officeId);

  const portalUserIds = (
    await prisma.client.findMany({
      where: { officeId, userId: { not: null } },
      select: { userId: true },
    })
  )
    .map((c) => c.userId!)
    .filter(Boolean);

  await prisma.$transaction(
    async (tx) => {
      await tx.payment.deleteMany({ where: { officeId } });
      await tx.installment.deleteMany({ where: { officeId } });
      await tx.contract.deleteMany({ where: { officeId } });
      await tx.task.deleteMany({ where: { officeId } });
      await tx.appointment.deleteMany({ where: { officeId } });
      await tx.document.deleteMany({ where: { officeId } });
      await tx.caseHistory.deleteMany({
        where: { case: { officeId } },
      });
      await tx.case.deleteMany({ where: { officeId } });
      await tx.triageAnswer.deleteMany({
        where: { triage: { officeId } },
      });
      await tx.triageDocument.deleteMany({
        where: { triage: { officeId } },
      });
      await tx.triageSession.deleteMany({ where: { officeId } });
      await tx.popAnswer.deleteMany({
        where: { attendance: { officeId } },
      });
      await tx.popAttendanceChecklistStatus.deleteMany({
        where: { attendance: { officeId } },
      });
      await tx.popAttendance.deleteMany({ where: { officeId } });
      await tx.popProcedureFavorite.deleteMany({ where: { officeId } });
      await tx.lead.deleteMany({ where: { officeId } });
      await tx.clientMessage.deleteMany({ where: { officeId } });
      await tx.clientFolderEvent.deleteMany({ where: { officeId } });
      await tx.client.deleteMany({ where: { officeId } });

      if (portalUserIds.length > 0) {
        await tx.user.deleteMany({
          where: {
            id: { in: portalUserIds },
            officeId,
            role: "CLIENT",
          },
        });
      }

      await tx.consentRecord.deleteMany({
        where: {
          officeId,
          subjectType: { in: ["LEAD", "VISITOR", "CLIENT"] },
        },
      });
      await tx.dataDeletionRequest.deleteMany({ where: { officeId } });
      await tx.notification.deleteMany({
        where: { user: { officeId } },
      });
      await tx.auditLog.deleteMany({ where: { officeId } });
    },
    { timeout: 120_000 }
  );

  await deleteLocalUploads();
  await deleteSupabaseObjects(storagePaths);

  console.log("\nLimpeza concluida. Sistema pronto para uso real.");
  console.log(
    "Mantidos: usuarios internos, advogados, colunas do kanban, blog, documentos legais LGPD."
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
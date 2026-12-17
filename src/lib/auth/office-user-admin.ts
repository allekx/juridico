import type { User } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";
import { createAdminClient } from "@/lib/supabase/admin";

export class OfficeUserAdminError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OfficeUserAdminError";
  }
}

export async function getOfficeUserOrThrow(
  officeId: string,
  userId: string
): Promise<User> {
  const user = await prisma.user.findFirst({
    where: {
      id: userId,
      officeId,
      deletedAt: null,
    },
  });

  if (!user) {
    throw new OfficeUserAdminError("Usuário não encontrado neste escritório");
  }

  return user;
}

async function countActiveAdmins(officeId: string): Promise<number> {
  return prisma.user.count({
    where: {
      officeId,
      role: "ADMIN",
      isActive: true,
      deletedAt: null,
    },
  });
}

function isSupabaseUserMissing(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("user not found") ||
    lower.includes("not found") ||
    lower.includes("user_not_found")
  );
}

/**
 * Bloqueia login no Supabase quando o UUID existe la.
 * Contas so no Prisma (legado) ignoram sem falhar: o login ja cai no `isActive`.
 */
async function syncSupabaseBan(userId: string, banned: boolean): Promise<boolean> {
  const admin = createAdminClient();
  const { error } = await admin.auth.admin.updateUserById(userId, {
    ban_duration: banned ? "876000h" : "none",
  });

  if (!error) {
    return true;
  }

  if (isSupabaseUserMissing(error.message)) {
    console.warn(
      `[admin] Supabase Auth sem usuario ${userId}; status aplicado só no Prisma.`
    );
    return false;
  }

  throw new OfficeUserAdminError(
    error.message || "Falha ao atualizar bloqueio no Supabase Auth"
  );
}

export async function setOfficeUserActive(
  officeId: string,
  userId: string,
  isActive: boolean
): Promise<User> {
  const target = await getOfficeUserOrThrow(officeId, userId);

  if (!isActive && target.role === "ADMIN") {
    const admins = await countActiveAdmins(officeId);
    if (admins <= 1) {
      throw new OfficeUserAdminError(
        "Não é possível desativar o único administrador ativo do escritório"
      );
    }
  }

  const updated = await prisma.user.update({
    where: { id: userId },
    data: { isActive },
  });

  await syncSupabaseBan(userId, !isActive);

  return updated;
}

export async function resetOfficeUserPassword(
  officeId: string,
  userId: string,
  password: string
): Promise<void> {
  await getOfficeUserOrThrow(officeId, userId);

  const admin = createAdminClient();
  const { error } = await admin.auth.admin.updateUserById(userId, {
    password,
    email_confirm: true,
  });

  if (error) {
    if (isSupabaseUserMissing(error.message)) {
      throw new OfficeUserAdminError(
        "Usuário existe no sistema, mas não no Supabase Auth. Recrie o login em Novo usuário ou use db:sync-user."
      );
    }
    throw new OfficeUserAdminError(
      error.message || "Falha ao redefinir senha no Supabase Auth"
    );
  }
}
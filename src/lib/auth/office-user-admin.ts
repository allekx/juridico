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

async function setSupabaseBan(userId: string, banned: boolean): Promise<void> {
  const admin = createAdminClient();
  const { error } = await admin.auth.admin.updateUserById(userId, {
    ban_duration: banned ? "876000h" : "none",
  });

  if (error) {
    throw new OfficeUserAdminError(
      error.message || "Falha ao atualizar bloqueio no Supabase Auth"
    );
  }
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

  await setSupabaseBan(userId, !isActive);

  return prisma.user.update({
    where: { id: userId },
    data: { isActive },
  });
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
    throw new OfficeUserAdminError(
      error.message || "Falha ao redefinir senha no Supabase Auth"
    );
  }
}
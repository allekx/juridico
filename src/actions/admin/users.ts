"use server";

import { revalidatePath } from "next/cache";
import { withPermission } from "@/lib/auth/guards";
import {
  ProvisionUserError,
  provisionOfficeUser,
} from "@/lib/auth/provision-user";
import {
  OfficeUserAdminError,
  resetOfficeUserPassword,
  setOfficeUserActive,
} from "@/lib/auth/office-user-admin";
import { logCreate, logUpdate } from "@/lib/audit/service";
import {
  createOfficeUserSchema,
  resetOfficeUserPasswordSchema,
} from "@/schemas/admin-users";
import type { ActionResult } from "@/types/auth";

function revalidateUsersAdmin() {
  revalidatePath("/dashboard/admin/usuarios");
}

export async function createOfficeUserAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult<{ id: string; email: string; name: string }>> {
  const actor = await withPermission("admin:write");

  const parsed = createOfficeUserSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    role: formData.get("role"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.errors[0]?.message ?? "Dados inválidos",
    };
  }

  const { name, email, role, password } = parsed.data;

  if (role === "ADMIN" && actor.role !== "ADMIN") {
    return {
      success: false,
      error: "Apenas administradores podem criar outro administrador",
    };
  }

  try {
    const user = await provisionOfficeUser({
      officeId: actor.officeId,
      email,
      name,
      role,
      password,
    });

    await logCreate(
      actor,
      "user",
      user.id,
      `Usuário criado: ${user.name} (${user.email})`,
      { email: user.email, role: user.role }
    );

    revalidateUsersAdmin();

    return {
      success: true,
      data: { id: user.id, email: user.email, name: user.name },
    };
  } catch (error) {
    if (error instanceof ProvisionUserError) {
      return { success: false, error: error.message };
    }
    console.error("[admin] createOfficeUserAction:", error);
    return {
      success: false,
      error: "Erro ao criar usuário. Tente novamente ou contate o suporte.",
    };
  }
}

export async function setOfficeUserActiveAction(
  userId: string,
  isActive: boolean
): Promise<ActionResult> {
  const actor = await withPermission("admin:write");

  if (actor.id === userId && !isActive) {
    return { success: false, error: "Você não pode desativar a própria conta" };
  }

  try {
    const updated = await setOfficeUserActive(
      actor.officeId,
      userId,
      isActive
    );

    await logUpdate(
      actor,
      "user",
      updated.id,
      isActive
        ? `Usuário reativado: ${updated.name}`
        : `Usuário desativado: ${updated.name}`,
      { email: updated.email, isActive }
    );

    revalidateUsersAdmin();
    return { success: true };
  } catch (error) {
    if (error instanceof OfficeUserAdminError) {
      return { success: false, error: error.message };
    }
    console.error("[admin] setOfficeUserActiveAction:", error);
    return { success: false, error: "Erro ao atualizar status do usuário" };
  }
}

export async function resetOfficeUserPasswordAction(
  _prev: ActionResult | null,
  formData: FormData
): Promise<ActionResult> {
  const actor = await withPermission("admin:write");

  const parsed = resetOfficeUserPasswordSchema.safeParse({
    userId: formData.get("userId"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.errors[0]?.message ?? "Dados inválidos",
    };
  }

  const { userId, password } = parsed.data;

  try {
    await resetOfficeUserPassword(actor.officeId, userId, password);

    await logUpdate(
      actor,
      "user",
      userId,
      "Senha redefinida pelo administrador",
      { actorId: actor.id }
    );

    revalidateUsersAdmin();
    return { success: true };
  } catch (error) {
    if (error instanceof OfficeUserAdminError) {
      return { success: false, error: error.message };
    }
    console.error("[admin] resetOfficeUserPasswordAction:", error);
    return { success: false, error: "Erro ao redefinir senha" };
  }
}
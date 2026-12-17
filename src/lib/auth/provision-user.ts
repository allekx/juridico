import type { User, UserRole } from "@prisma/client";
import { prisma } from "@/lib/prisma/client";
import { createAdminClient, syncUserRoleMetadata } from "@/lib/supabase/admin";

export class ProvisionUserError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ProvisionUserError";
  }
}

async function findAuthUserByEmail(email: string) {
  const admin = createAdminClient();
  const normalized = email.trim().toLowerCase();
  let page = 1;
  const perPage = 200;

  while (page <= 10) {
    const { data, error } = await admin.auth.admin.listUsers({
      page,
      perPage,
    });

    if (error) {
      throw new ProvisionUserError(
        `Não foi possível consultar o Supabase Auth: ${error.message}`
      );
    }

    const match = data.users.find(
      (user) => user.email?.toLowerCase() === normalized
    );
    if (match) return match;

    if (data.users.length < perPage) break;
    page += 1;
  }

  return null;
}

function isAlreadyRegisteredMessage(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("already") ||
    lower.includes("registered") ||
    lower.includes("exists")
  );
}

export interface ProvisionOfficeUserInput {
  officeId: string;
  email: string;
  name: string;
  role: UserRole;
  password: string;
}

/**
 * Cria ou reconcilia usuário no Supabase Auth e na tabela `users` (mesmo ID).
 */
export async function provisionOfficeUser(
  input: ProvisionOfficeUserInput
): Promise<User> {
  const email = input.email.trim().toLowerCase();
  const name = input.name.trim();
  const admin = createAdminClient();

  const existingDb = await prisma.user.findFirst({
    where: {
      officeId: input.officeId,
      email,
      deletedAt: null,
    },
  });

  let authUser = await findAuthUserByEmail(email);

  if (!authUser) {
    const { data, error } = await admin.auth.admin.createUser({
      email,
      password: input.password,
      email_confirm: true,
      app_metadata: { role: input.role, office_id: input.officeId },
      user_metadata: { name },
    });

    if (error) {
      if (isAlreadyRegisteredMessage(error.message)) {
        authUser = await findAuthUserByEmail(email);
      } else {
        throw new ProvisionUserError(
          error.message || "Falha ao criar usuário no Supabase Auth"
        );
      }
    } else if (data.user) {
      authUser = data.user;
    }
  }

  if (!authUser) {
    throw new ProvisionUserError(
      "Não foi possível criar ou localizar o usuário no Supabase Auth"
    );
  }

  if (existingDb && existingDb.id !== authUser.id) {
    throw new ProvisionUserError(
      "Este e-mail já está vinculado a outro ID no banco. Use db:sync-user no terminal ou contate o suporte técnico."
    );
  }

  const { error: passwordError } = await admin.auth.admin.updateUserById(
    authUser.id,
    {
      password: input.password,
      email_confirm: true,
      app_metadata: { role: input.role, office_id: input.officeId },
      user_metadata: { name },
    }
  );

  if (passwordError) {
    throw new ProvisionUserError(
      passwordError.message || "Falha ao definir senha no Supabase Auth"
    );
  }

  const dbUser = await prisma.user.upsert({
    where: { id: authUser.id },
    update: {
      email,
      name,
      role: input.role,
      officeId: input.officeId,
      isActive: true,
      deletedAt: null,
    },
    create: {
      id: authUser.id,
      email,
      name,
      role: input.role,
      officeId: input.officeId,
      isActive: true,
    },
  });

  await syncUserRoleMetadata(authUser.id, input.role, input.officeId, {
    name,
  });

  return dbUser;
}
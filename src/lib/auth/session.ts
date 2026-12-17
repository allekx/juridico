import { cache } from "react";
import { unstable_cache } from "next/cache";
import { redirect } from "next/navigation";
import type { UserRole } from "@prisma/client";
import type { User } from "@supabase/supabase-js";
import { DEFAULT_REDIRECT } from "@/constants/roles";
import { prisma } from "@/lib/prisma/client";
import { createClient } from "@/lib/supabase/server";
import { syncUserRoleMetadata } from "@/lib/supabase/admin";
import {
  extractAvatarFromUser,
  extractNameFromUser,
  extractOfficeIdFromUser,
  extractRoleFromUser,
} from "@/lib/auth/roles";
import type { AuthUser, SessionUser } from "@/types/auth";

const readAuthUserFromSession = cache(async () => {
  try {
    const supabase = await createClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    const sessionUser = session?.user ?? null;
    if (sessionUser && buildAuthUserFromJwt(sessionUser)) {
      return sessionUser;
    }

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();

    if (error) {
      console.error("[auth] getUser:", error.message);
      return sessionUser;
    }

    return user ?? sessionUser;
  } catch (error) {
    console.error("[auth] readAuthUserFromSession:", error);
    return null;
  }
});

function buildAuthUserFromJwt(authUser: User): AuthUser | null {
  const role = extractRoleFromUser(authUser);
  const officeId = extractOfficeIdFromUser(authUser);

  if (!role || !officeId) {
    return null;
  }

  return {
    id: authUser.id,
    email: authUser.email!,
    name: extractNameFromUser(authUser),
    role,
    officeId,
    avatarUrl: extractAvatarFromUser(authUser),
    isActive: true,
  };
}

const getCachedDbUser = (authUserId: string, email?: string | null) =>
  unstable_cache(
    async () => {
      try {
        return await prisma.user.findFirst({
          where: {
            deletedAt: null,
            isActive: true,
            OR: [{ id: authUserId }, ...(email ? [{ email }] : [])],
          },
          select: {
            id: true,
            email: true,
            name: true,
            role: true,
            officeId: true,
            avatarUrl: true,
            isActive: true,
          },
        });
      } catch (error) {
        console.error("[auth] getCachedDbUser:", error);
        return null;
      }
    },
    ["auth-db-user", authUserId, email ?? ""],
    { revalidate: 300 }
  )();

function scheduleMetadataSync(
  userId: string,
  role: UserRole,
  officeId: string,
  profile?: { name?: string; avatarUrl?: string | null }
) {
  void unstable_cache(
    async () => {
      await syncUserRoleMetadata(userId, role, officeId, profile);
      return true;
    },
    ["auth-sync-metadata", userId, role, officeId],
    { revalidate: 300 }
  )();
}

export async function getSession() {
  return readAuthUserFromSession();
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const user = await getCurrentUser();
  if (!user) return null;

  return {
    id: user.id,
    email: user.email,
    role: user.role,
  };
}

export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
  const authUser = await readAuthUserFromSession();
  if (!authUser?.id) return null;

  const fromJwt = buildAuthUserFromJwt(authUser);
  const dbUser = await getCachedDbUser(authUser.id, authUser.email);

  // Perfil ativo no Prisma é a fonte da verdade (papel, escritório, nome).
  if (dbUser) {
    if (
      fromJwt?.role !== dbUser.role ||
      fromJwt?.officeId !== dbUser.officeId
    ) {
      scheduleMetadataSync(dbUser.id, dbUser.role, dbUser.officeId, {
        name: dbUser.name,
        avatarUrl: dbUser.avatarUrl,
      });
    }
    return dbUser;
  }

  if (fromJwt) {
    return fromJwt;
  }

  return null;
});

export async function requireAuth(): Promise<AuthUser> {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

export async function requireRole(allowedRoles: UserRole[]): Promise<AuthUser> {
  const user = await requireAuth();

  if (!allowedRoles.includes(user.role)) {
    redirect(DEFAULT_REDIRECT[user.role]);
  }

  return user;
}

export async function redirectIfAuthenticated() {
  try {
    const user = await getCurrentUser();
    if (user) {
      redirect(DEFAULT_REDIRECT[user.role]);
    }
  } catch {
    // Banco indisponível | mantém na tela de login
  }
}

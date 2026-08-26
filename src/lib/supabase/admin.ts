import { createClient } from "@supabase/supabase-js";
import type { UserRole } from "@prisma/client";
import { getSupabaseUrl } from "@/lib/supabase/env";

export function getSupabaseServiceKey(): string {
  return (
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    process.env.SUPABASE_SECRET_KEY ??
    ""
  );
}

export function createAdminClient() {
  const serviceKey = getSupabaseServiceKey();
  if (!serviceKey) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY não configurada");
  }

  return createClient(getSupabaseUrl(), serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

interface UserAuthProfile {
  name?: string;
  avatarUrl?: string | null;
}

export async function syncUserRoleMetadata(
  userId: string,
  role: UserRole,
  officeId: string,
  profile?: UserAuthProfile
): Promise<void> {
  try {
    const admin = createAdminClient();

    const userMetadata: Record<string, string> = {};
    if (profile?.name?.trim()) {
      userMetadata.name = profile.name.trim();
    }
    if (profile?.avatarUrl) {
      userMetadata.avatar_url = profile.avatarUrl;
    }

    const { error } = await admin.auth.admin.updateUserById(userId, {
      app_metadata: { role, office_id: officeId },
      ...(Object.keys(userMetadata).length > 0
        ? { user_metadata: userMetadata }
        : {}),
    });

    if (error) {
      console.error("[auth] Falha ao sincronizar app_metadata:", error.message);
    }
  } catch (error) {
    console.error("[auth] syncUserRoleMetadata:", error);
  }
}

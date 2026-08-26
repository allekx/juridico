import type { UserRole } from "@prisma/client";
import type { User } from "@supabase/supabase-js";

const VALID_ROLES: UserRole[] = [
  "ADMIN",
  "LAWYER",
  "ASSISTANT",
  "FINANCIAL",
  "CLIENT",
];

export function isValidRole(role: string): role is UserRole {
  return VALID_ROLES.includes(role as UserRole);
}

export function extractRoleFromUser(user: User): UserRole | null {
  const role = user.app_metadata?.role as string | undefined;

  if (role && isValidRole(role)) {
    return role;
  }

  return null;
}

export function extractOfficeIdFromUser(user: User): string | null {
  const officeId = user.app_metadata?.office_id;
  return typeof officeId === "string" && officeId.length > 0 ? officeId : null;
}

export function extractNameFromUser(user: User): string {
  const name = user.user_metadata?.name;
  if (typeof name === "string" && name.trim()) {
    return name.trim();
  }

  const email = user.email?.split("@")[0];
  return email?.trim() || "Usuário";
}

export function extractAvatarFromUser(user: User): string | null {
  const avatar = user.user_metadata?.avatar_url;
  return typeof avatar === "string" && avatar.length > 0 ? avatar : null;
}

export function isAdmin(role: UserRole): boolean {
  return role === "ADMIN";
}

export function isInternal(role: UserRole): boolean {
  return role !== "CLIENT";
}

export function isClient(role: UserRole): boolean {
  return role === "CLIENT";
}

import { prisma } from "@/lib/prisma/client";
import type { UserRole } from "@prisma/client";

export interface OfficeUserRow {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  lastLogin: Date | null;
}

export type OfficeUserStatusFilter = "active" | "inactive" | "all";

export function parseOfficeUserStatusFilter(
  value: string | undefined
): OfficeUserStatusFilter {
  if (value === "inactive" || value === "all") return value;
  return "active";
}

export interface OfficeUserStats {
  total: number;
  active: number;
  inactive: number;
  admins: number;
}

export async function getOfficeUserStats(
  officeId: string
): Promise<OfficeUserStats> {
  const [total, active, admins] = await Promise.all([
    prisma.user.count({ where: { officeId, deletedAt: null } }),
    prisma.user.count({
      where: { officeId, deletedAt: null, isActive: true },
    }),
    prisma.user.count({
      where: {
        officeId,
        deletedAt: null,
        isActive: true,
        role: "ADMIN",
      },
    }),
  ]);

  return {
    total,
    active,
    inactive: total - active,
    admins,
  };
}

export async function getOfficeUsers(
  officeId: string,
  status: OfficeUserStatusFilter = "active"
): Promise<OfficeUserRow[]> {
  return prisma.user.findMany({
    where: {
      officeId,
      deletedAt: null,
      ...(status === "active" && { isActive: true }),
      ...(status === "inactive" && { isActive: false }),
    },
    orderBy: [{ isActive: "desc" }, { name: "asc" }],
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
      lastLogin: true,
    },
  });
}
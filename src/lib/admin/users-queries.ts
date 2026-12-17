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

export async function getOfficeUsers(
  officeId: string
): Promise<OfficeUserRow[]> {
  return prisma.user.findMany({
    where: {
      officeId,
      deletedAt: null,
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
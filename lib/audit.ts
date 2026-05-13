import { AuditAction } from "@prisma/client";
import { prisma } from "./prisma";
export async function logAudit(userId: string, action: AuditAction, patientId?: string, metadata?: string) {
  await prisma.auditLog.create({ data: { userId, action, patientId, metadata } });
}

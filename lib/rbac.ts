import { Role } from "@prisma/client";
export const canViewPatient = (role: Role) => [Role.ADMIN, Role.PROVIDER, Role.CAREGIVER, Role.PATIENT].includes(role);

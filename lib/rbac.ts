import { Role } from "@prisma/client";

export type PatientViewContext = {
  viewerRole: Role;
  viewerId: string;
  patientUserId: string;
  hasActiveConsent?: boolean;
  isCareTeamMember?: boolean;
};

export const canViewPatient = ({
  viewerRole,
  viewerId,
  patientUserId,
  hasActiveConsent = false,
  isCareTeamMember = false,
}: PatientViewContext) => {
  if (viewerRole === Role.ADMIN) {
    return true;
  }

  if (viewerRole === Role.PATIENT) {
    return viewerId === patientUserId;
  }

  if (viewerRole === Role.PROVIDER || viewerRole === Role.CAREGIVER) {
    return hasActiveConsent || isCareTeamMember;
  }

  return false;
};

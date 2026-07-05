// Demo mode: Clerk auth can succeed locally without an active organization
// claim. Use the same mocked org across dashboard + widget flows.
//
// Production version: remove this fallback and require identity.orgId.
export const DEMO_ORGANIZATION_ID =
  process.env.DEMO_ORGANIZATION_ID || "org_31QtvqJKwhtvop04esLJMkmFouB";

export function getOrganizationId(identity: { orgId?: string | null }) {
  return identity.orgId || DEMO_ORGANIZATION_ID;
}

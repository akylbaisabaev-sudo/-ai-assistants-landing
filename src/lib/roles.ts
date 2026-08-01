export const OWNER_EMAIL = (process.env.OWNER_EMAIL || "akylbaisabaev@gmail.com").toLowerCase();

export type Role = "owner" | "admin" | "user";

/** The owner email is always the source of truth — a stored role can never
 * override it, and it can never be downgraded by another admin. */
export function resolveRole(email: string, storedRole: Role): Role {
  return email.toLowerCase() === OWNER_EMAIL ? "owner" : storedRole;
}

export function canViewLeads(role: Role): boolean {
  return role === "owner" || role === "admin";
}

export function canManageAdmins(role: Role): boolean {
  return role === "owner";
}

import { getSession } from "./session";
import { getUsers } from "./store";
import { resolveRole, type Role } from "./roles";

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export async function getCurrentUser(): Promise<PublicUser | null> {
  const session = await getSession();
  if (!session.userId) return null;

  const users = await getUsers();
  const user = users.find((u) => u.id === session.userId);
  if (!user) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: resolveRole(user.email, user.role),
    createdAt: user.createdAt,
  };
}

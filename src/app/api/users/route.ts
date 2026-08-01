import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getUsers } from "@/lib/store";
import { canManageAdmins, resolveRole } from "@/lib/roles";

export async function GET() {
  const current = await getCurrentUser();
  if (!current || !canManageAdmins(current.role)) {
    return NextResponse.json({ error: "Доступ запрещён" }, { status: 403 });
  }

  const users = await getUsers();
  return NextResponse.json({
    users: users
      .map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        role: resolveRole(u.email, u.role),
        createdAt: u.createdAt,
      }))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
  });
}

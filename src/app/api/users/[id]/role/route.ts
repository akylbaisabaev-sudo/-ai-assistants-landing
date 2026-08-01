import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getUsers, saveUsers } from "@/lib/store";
import { canManageAdmins, resolveRole, OWNER_EMAIL } from "@/lib/roles";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const current = await getCurrentUser();
  if (!current || !canManageAdmins(current.role)) {
    return NextResponse.json({ error: "Доступ запрещён" }, { status: 403 });
  }

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const role = body?.role;

  if (role !== "admin" && role !== "user") {
    return NextResponse.json({ error: "Некорректная роль" }, { status: 400 });
  }

  const users = await getUsers();
  const target = users.find((u) => u.id === id);
  if (!target) {
    return NextResponse.json({ error: "Пользователь не найден" }, { status: 404 });
  }
  if (target.email.toLowerCase() === OWNER_EMAIL) {
    return NextResponse.json({ error: "Нельзя изменить роль владельца" }, { status: 400 });
  }

  target.role = role;
  await saveUsers(users);

  return NextResponse.json({
    user: {
      id: target.id,
      name: target.name,
      email: target.email,
      role: resolveRole(target.email, target.role),
      createdAt: target.createdAt,
    },
  });
}

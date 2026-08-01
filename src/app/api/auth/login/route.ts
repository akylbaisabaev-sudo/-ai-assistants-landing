import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { getUsers } from "@/lib/store";
import { verifyPassword } from "@/lib/password";
import { resolveRole } from "@/lib/roles";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json({ error: "Введите email и пароль" }, { status: 400 });
  }

  const users = await getUsers();
  const user = users.find((u) => u.email === email);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return NextResponse.json({ error: "Неверный email или пароль" }, { status: 401 });
  }

  const session = await getSession();
  session.userId = user.id;
  await session.save();

  return NextResponse.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: resolveRole(user.email, user.role),
      createdAt: user.createdAt,
    },
  });
}

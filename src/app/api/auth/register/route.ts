import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getSession } from "@/lib/session";
import { getUsers, saveUsers } from "@/lib/store";
import { hashPassword } from "@/lib/password";
import { resolveRole } from "@/lib/roles";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!name || name.length < 2) {
    return NextResponse.json({ error: "Введите имя (минимум 2 символа)" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Некорректный email" }, { status: 400 });
  }
  if (password.length < 6) {
    return NextResponse.json({ error: "Пароль должен быть не менее 6 символов" }, { status: 400 });
  }

  const users = await getUsers();
  if (users.some((u) => u.email === email)) {
    return NextResponse.json(
      { error: "Пользователь с таким email уже зарегистрирован" },
      { status: 409 }
    );
  }

  const newUser = {
    id: randomUUID(),
    name,
    email,
    passwordHash: hashPassword(password),
    role: "user" as const,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  await saveUsers(users);

  const session = await getSession();
  session.userId = newUser.id;
  await session.save();

  return NextResponse.json({
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: resolveRole(newUser.email, newUser.role),
      createdAt: newUser.createdAt,
    },
  });
}

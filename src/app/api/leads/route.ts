import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getCurrentUser } from "@/lib/auth";
import { getLeads, saveLeads } from "@/lib/store";
import { canViewLeads } from "@/lib/roles";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || !canViewLeads(user.role)) {
    return NextResponse.json({ error: "Доступ запрещён" }, { status: 403 });
  }

  const leads = await getLeads();
  return NextResponse.json({ leads: [...leads].reverse() });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim().slice(0, 200) : "";
  const contact = typeof body?.contact === "string" ? body.contact.trim().slice(0, 200) : "";
  const need = typeof body?.need === "string" ? body.need.trim().slice(0, 2000) : "";

  if (!name || !contact || !need) {
    return NextResponse.json({ error: "Заполните все поля" }, { status: 400 });
  }

  const leads = await getLeads();
  const lead = {
    id: randomUUID(),
    name,
    contact,
    need,
    createdAt: new Date().toISOString(),
    status: "new" as const,
  };
  leads.push(lead);
  await saveLeads(leads);

  return NextResponse.json({ lead });
}

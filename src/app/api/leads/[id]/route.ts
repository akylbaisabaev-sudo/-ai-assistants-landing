import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getLeads, saveLeads } from "@/lib/store";
import { canViewLeads } from "@/lib/roles";

const ALLOWED_STATUSES = ["new", "in_progress", "done"];

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user || !canViewLeads(user.role)) {
    return NextResponse.json({ error: "Доступ запрещён" }, { status: 403 });
  }

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const status = body?.status;

  if (!ALLOWED_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Некорректный статус" }, { status: 400 });
  }

  const leads = await getLeads();
  const lead = leads.find((l) => l.id === id);
  if (!lead) {
    return NextResponse.json({ error: "Заявка не найдена" }, { status: 404 });
  }

  lead.status = status;
  await saveLeads(leads);

  return NextResponse.json({ lead });
}

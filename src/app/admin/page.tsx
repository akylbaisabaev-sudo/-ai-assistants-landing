"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Inbox,
  Loader2,
  Mail,
  Phone,
  ShieldCheck,
  ShieldOff,
  User as UserIcon,
  Users,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import GlowBackground from "@/components/ui/GlowBackground";
import { useAuth, type CurrentUser } from "@/context/AuthContext";

interface Lead {
  id: string;
  name: string;
  contact: string;
  need: string;
  createdAt: string;
  status: "new" | "in_progress" | "done";
}

const STATUS_LABEL: Record<Lead["status"], string> = {
  new: "Новая",
  in_progress: "В работе",
  done: "Готово",
};

const STATUS_COLOR: Record<Lead["status"], string> = {
  new: "bg-cyan/15 text-cyan",
  in_progress: "bg-amber-400/15 text-amber-300",
  done: "bg-emerald-400/15 text-emerald-300",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("ru-RU", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<"leads" | "users">("leads");

  const canView = user && (user.role === "owner" || user.role === "admin");
  const isOwner = user?.role === "owner";

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login?redirect=/admin");
      return;
    }
    if (!canView) {
      router.replace("/");
    }
  }, [loading, user, canView, router]);

  if (loading || !canView) {
    return (
      <>
        <Header />
        <main className="flex min-h-[70vh] flex-1 items-center justify-center">
          <Loader2 className="animate-spin text-cyan" size={28} />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="relative flex-1 overflow-hidden py-32">
        <GlowBackground variant="section" />
        <div className="container-xl relative">
          <div className="mb-8 flex flex-col gap-1">
            <h1 className="text-2xl font-semibold text-white sm:text-3xl">Панель управления</h1>
            <p className="text-sm text-muted">
              Вы вошли как <span className="text-cyan">{user?.name}</span>
              {isOwner ? " · владелец" : " · администратор"}
            </p>
          </div>

          <div className="mb-8 flex w-fit gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
            <button
              onClick={() => setTab("leads")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                tab === "leads" ? "bg-gradient-to-r from-primary to-cyan text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              <Inbox size={15} /> Заявки
            </button>
            {isOwner && (
              <button
                onClick={() => setTab("users")}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  tab === "users" ? "bg-gradient-to-r from-primary to-cyan text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                <Users size={15} /> Пользователи
              </button>
            )}
          </div>

          {tab === "leads" ? <LeadsTab /> : <UsersTab />}
        </div>
      </main>
      <Footer />
    </>
  );
}

function LeadsTab() {
  const [leads, setLeads] = useState<Lead[] | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const res = await fetch("/api/leads");
    if (!res.ok) {
      setError("Не удалось загрузить заявки");
      return;
    }
    const data = await res.json();
    setLeads(data.leads);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function updateStatus(id: string, status: Lead["status"]) {
    setLeads((prev) => prev?.map((l) => (l.id === id ? { ...l, status } : l)) ?? prev);
    await fetch(`/api/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
  }

  if (error) return <p className="text-sm text-red-400">{error}</p>;
  if (!leads) return <Loader2 className="animate-spin text-cyan" size={24} />;

  if (leads.length === 0) {
    return (
      <div className="glass flex flex-col items-center gap-3 rounded-2xl py-16 text-center">
        <Inbox size={36} className="text-slate-500" />
        <p className="text-sm text-muted">Пока нет ни одной заявки с сайта</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {leads.map((lead) => (
        <div key={lead.id} className="glass flex flex-col gap-3 rounded-2xl p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-white">{lead.name}</p>
              <p className="text-xs text-muted">{formatDate(lead.createdAt)}</p>
            </div>
            <select
              value={lead.status}
              onChange={(e) => updateStatus(lead.id, e.target.value as Lead["status"])}
              className={`rounded-full border-none px-3 py-1 text-xs font-semibold outline-none ${STATUS_COLOR[lead.status]}`}
            >
              {(Object.keys(STATUS_LABEL) as Lead["status"][]).map((s) => (
                <option key={s} value={s} className="bg-[#111827] text-white">
                  {STATUS_LABEL[s]}
                </option>
              ))}
            </select>
          </div>
          <p className="flex items-center gap-2 text-sm text-slate-300">
            <Phone size={14} className="shrink-0 text-cyan" /> {lead.contact}
          </p>
          <p className="rounded-xl border border-white/5 bg-white/[0.02] p-3 text-sm leading-relaxed text-slate-300">
            {lead.need}
          </p>
        </div>
      ))}
    </div>
  );
}

function UsersTab() {
  const [users, setUsers] = useState<CurrentUser[] | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const res = await fetch("/api/users");
    if (!res.ok) {
      setError("Не удалось загрузить пользователей");
      return;
    }
    const data = await res.json();
    setUsers(data.users);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function toggleAdmin(id: string, currentRole: string) {
    const nextRole = currentRole === "admin" ? "user" : "admin";
    setUsers((prev) => prev?.map((u) => (u.id === id ? { ...u, role: nextRole as CurrentUser["role"] } : u)) ?? prev);
    await fetch(`/api/users/${id}/role`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: nextRole }),
    });
  }

  if (error) return <p className="text-sm text-red-400">{error}</p>;
  if (!users) return <Loader2 className="animate-spin text-cyan" size={24} />;

  return (
    <div className="glass overflow-hidden rounded-2xl">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wide text-slate-500">
            <th className="p-4 font-medium">Пользователь</th>
            <th className="p-4 font-medium">Регистрация</th>
            <th className="p-4 font-medium">Роль</th>
            <th className="p-4 font-medium text-right">Действия</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-b border-white/5 last:border-0">
              <td className="p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-cyan text-xs font-semibold text-white">
                    {u.name[0]?.toUpperCase() || <UserIcon size={14} />}
                  </span>
                  <div>
                    <p className="font-medium text-white">{u.name}</p>
                    <p className="flex items-center gap-1 text-xs text-muted">
                      <Mail size={11} /> {u.email}
                    </p>
                  </div>
                </div>
              </td>
              <td className="p-4 text-muted">{formatDate(u.createdAt)}</td>
              <td className="p-4">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    u.role === "owner"
                      ? "bg-primary/20 text-primary"
                      : u.role === "admin"
                        ? "bg-cyan/15 text-cyan"
                        : "bg-white/5 text-slate-400"
                  }`}
                >
                  {u.role === "owner" ? "Владелец" : u.role === "admin" ? "Администратор" : "Пользователь"}
                </span>
              </td>
              <td className="p-4 text-right">
                {u.role !== "owner" && (
                  <button
                    onClick={() => toggleAdmin(u.id, u.role)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-primary/50 hover:text-white"
                  >
                    {u.role === "admin" ? (
                      <>
                        <ShieldOff size={13} /> Забрать доступ
                      </>
                    ) : (
                      <>
                        <ShieldCheck size={13} /> Сделать админом
                      </>
                    )}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

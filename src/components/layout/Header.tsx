"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutDashboard, LogOut, Menu, Sparkles, User, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const NAV_LINKS = [
  { href: "#advantages", label: "Преимущества" },
  { href: "#assistants", label: "Ассистенты" },
  { href: "#how-it-works", label: "Как это работает" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();
  const router = useRouter();
  const canViewAdmin = user && (user.role === "owner" || user.role === "admin");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  async function handleLogout() {
    await logout();
    setUserMenuOpen(false);
    router.push("/");
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container-xl">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled ? "glass-strong shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)]" : "bg-transparent"
          }`}
        >
          <Link href="/#top" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-cyan shadow-[0_0_20px_-2px_rgba(59,130,246,0.7)]">
              <Sparkles size={17} className="text-white" />
            </span>
            <span className="text-[17px] font-semibold tracking-tight text-white">NeuroStaff</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a href="/#cta" className="btn-primary px-5 py-2.5 text-[13px]">
              Получить консультацию
            </a>

            {user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen((v) => !v)}
                  aria-label="Аккаунт"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {user.name[0]?.toUpperCase() || <User size={16} />}
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="glass-strong absolute right-0 top-[calc(100%+8px)] w-56 overflow-hidden rounded-2xl py-1.5 shadow-2xl"
                    >
                      <div className="border-b border-white/10 px-4 py-2.5">
                        <p className="truncate text-sm font-medium text-white">{user.name}</p>
                        <p className="truncate text-xs text-muted">{user.email}</p>
                      </div>
                      {canViewAdmin && (
                        <Link
                          href="/admin"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5"
                        >
                          <LayoutDashboard size={15} /> Панель управления
                        </Link>
                      )}
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-red-400 hover:bg-white/5"
                      >
                        <LogOut size={15} /> Выйти
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                href="/login"
                className="rounded-full px-4 py-2.5 text-[13px] font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                Войти
              </Link>
            )}
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Меню"
            className="flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -12, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="mt-2 overflow-hidden lg:hidden"
            >
              <div className="glass-strong flex flex-col gap-1 rounded-2xl p-3">
                {user && (
                  <div className="mb-1 flex items-center gap-3 rounded-xl bg-white/5 p-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-cyan text-sm font-semibold text-white">
                      {user.name[0]?.toUpperCase() || <User size={14} />}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">{user.name}</p>
                      <p className="truncate text-xs text-muted">{user.email}</p>
                    </div>
                  </div>
                )}

                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={`/${link.href}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
                  >
                    {link.label}
                  </a>
                ))}

                {canViewAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
                  >
                    <LayoutDashboard size={15} /> Панель управления
                  </Link>
                )}

                <a
                  href="/#cta"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary mt-1 justify-center py-2.5 text-sm"
                >
                  Получить консультацию
                </a>

                {user ? (
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileOpen(false);
                    }}
                    className="flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-red-400 hover:bg-white/5"
                  >
                    <LogOut size={15} /> Выйти
                  </button>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-secondary mt-1 justify-center py-2.5 text-sm"
                  >
                    Войти
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

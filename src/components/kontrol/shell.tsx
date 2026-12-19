import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  CalendarClock,
  History,
  LayoutDashboard,
  ListTodo,
  Menu,
  Settings,
  Users,
  type LucideIcon,
} from "lucide-react";
import { clsx } from "clsx";
import { formatDate, todayISO } from "@/lib/kontrol/dates";
import { useKontrol } from "@/lib/kontrol/store";
import { DialogHost } from "./dialogs";

type NavTo = "/" | "/tasks" | "/deadlines" | "/reports" | "/history" | "/employees" | "/settings";

const NAV: Array<{ to: NavTo; label: string; icon: LucideIcon }> = [
  { to: "/", label: "Обзор", icon: LayoutDashboard },
  { to: "/tasks", label: "Все задачи", icon: ListTodo },
  { to: "/deadlines", label: "Контроль сроков", icon: CalendarClock },
  { to: "/reports", label: "Отчёты", icon: BarChart3 },
  { to: "/history", label: "История изменений", icon: History },
  { to: "/employees", label: "Сотрудники", icon: Users },
  { to: "/settings", label: "Настройки", icon: Settings },
];

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`;
  return letters.toUpperCase() || "К";
}

function Mark() {
  return (
    <span className="relative grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-on-primary shadow-primary" aria-hidden="true">
      <svg viewBox="0 0 32 32" className="size-6">
        <path
          d="M7.5 16.6 13 22.2 24.5 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-teal ring-2 ring-navy" />
    </span>
  );
}

function Brand({ organization }: { organization?: string }) {
  return (
    <div className="px-4 pt-4 pb-3">
      <div className="flex items-center gap-3">
        <Mark />
        <div className="min-w-0">
          <p className="text-sm font-extrabold tracking-widest text-on-navy">КОНТРОЛЬ</p>
          <p className="text-xs text-navy-muted">Рабочее пространство</p>
        </div>
      </div>
      {organization ? (
        <p className="mt-3 truncate rounded-lg bg-navy-hover px-3 py-1.5 text-xs font-medium text-on-navy">{organization}</p>
      ) : null}
    </div>
  );
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-0.5 px-3" aria-label="Разделы">
      {NAV.map((item) => {
        const active = pathname === item.to;
        const Icon = item.icon;
        return (
          <Link
            key={item.to}
            to={item.to}
            aria-current={active ? "page" : undefined}
            onClick={onNavigate}
            className={clsx(
              "flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm font-semibold transition-colors",
              active
                ? "bg-primary text-on-primary shadow-primary"
                : "text-navy-muted hover:bg-navy-hover hover:text-on-navy",
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function UserChip({ name }: { name: string }) {
  return (
    <div className="mt-auto flex shrink-0 items-center gap-2 border-t border-navy-line px-4 py-2">
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-bold text-on-primary">
        {initials(name)}
      </span>
      <div className="min-w-0">
        <p className="truncate text-xs font-semibold leading-tight text-on-navy">{name}</p>
        <p className="truncate text-[10px] leading-tight text-navy-muted">Локальная демонстрация</p>
      </div>
    </div>
  );
}

export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const booted = useKontrol((state) => state.booted);
  const settings = useKontrol((state) => state.settings);
  const storageError = useKontrol((state) => state.storageError);
  const dismissStorageError = useKontrol((state) => state.dismissStorageError);
  const boot = useKontrol((state) => state.boot);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    boot();
  }, [boot]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!booted) return;
    document.title = `${title} — Контроль`;
  }, [booted, title]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const today = todayISO();

  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col overflow-hidden bg-navy md:flex">
        <Brand organization={booted ? settings.organizationName : undefined} />
        <div className="min-h-0 flex-1 overflow-y-auto pb-2">
          <NavLinks pathname={pathname} />
        </div>
        <UserChip name={booted ? settings.currentUserName : "Загрузка"} />
      </aside>

      {menuOpen ? (
        <div className="fixed inset-0 z-30 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-navy/60"
            aria-label="Закрыть меню"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col overflow-hidden bg-navy shadow-pop">
            <Brand organization={booted ? settings.organizationName : undefined} />
            <div className="min-h-0 flex-1 overflow-y-auto">
              <NavLinks pathname={pathname} onNavigate={() => setMenuOpen(false)} />
            </div>
            <UserChip name={booted ? settings.currentUserName : "Загрузка"} />
          </div>
        </div>
      ) : null}

      <div className="min-w-0 md:pl-64">
        <header className="sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-3 px-4 py-3 md:px-8">
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-lg text-ink hover:bg-canvas md:hidden"
              aria-label="Открыть меню"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold tracking-wide text-muted">
                {booted ? `Сегодня · ${formatDate(today, settings.dateFormat)}` : "Контроль"}
              </p>
              <h1 className="truncate text-lg font-bold tracking-tight text-ink md:text-xl">{booted ? title : "Контроль"}</h1>
            </div>
            {booted && actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
          </div>
        </header>

        <div className="mx-auto w-full max-w-7xl px-4 py-5 md:px-8 md:py-6">
          {!booted ? (
            <p className="text-sm text-muted">Загрузка рабочего пространства…</p>
          ) : (
            <>
              {subtitle ? <p className="max-w-3xl text-sm text-pretty text-muted">{subtitle}</p> : null}
              {storageError ? (
                <div className="mt-4 flex flex-wrap items-start justify-between gap-3 rounded-xl border border-orange/30 bg-soon-soft px-4 py-3 text-sm text-ink">
                  <p className="max-w-3xl text-pretty">{storageError}</p>
                  <button type="button" className="h-11 shrink-0 font-semibold text-primary" onClick={dismissStorageError}>
                    Скрыть
                  </button>
                </div>
              ) : null}
              <div className={subtitle || storageError ? "mt-5" : ""}>{children}</div>
            </>
          )}
        </div>
      </div>
      {booted ? <DialogHost /> : null}
    </div>
  );
}

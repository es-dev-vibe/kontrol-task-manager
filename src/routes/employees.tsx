import { createFileRoute } from "@tanstack/react-router";
import { clsx } from "clsx";
import { todayISO } from "@/lib/kontrol/dates";
import { employeeWorkload } from "@/lib/kontrol/report";
import { useKontrol } from "@/lib/kontrol/store";
import { AppShell } from "@/components/kontrol/shell";
import { Button, EmptyState } from "@/components/kontrol/ui";

export const Route = createFileRoute("/employees")({ component: EmployeesPage });

function EmployeesPage() {
  const employees = useKontrol((state) => state.employees);
  const tasks = useKontrol((state) => state.tasks);
  const openDialog = useKontrol((state) => state.openDialog);
  const today = todayISO();

  return (
    <AppShell
      title="Сотрудники"
      subtitle="Справочник демонстрационной команды и загрузка по назначенным задачам."
      actions={<Button onClick={() => openDialog({ type: "employee-form", mode: "create" })}>Добавить сотрудника</Button>}
    >
      {employees.length === 0 ? (
        <EmptyState title="Сотрудников нет" text="Добавьте сотрудника, чтобы назначать на него задачи." />
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {employees.map((employee, index) => {
            const stats = employeeWorkload(tasks, employee.id, today);
            const completion = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
            return (
              <li key={employee.id} className="rounded-xl bg-surface p-4 shadow-card md:p-5">
                <button
                  type="button"
                  className="flex w-full items-center gap-3 text-left"
                  onClick={() => openDialog({ type: "employee-view", employeeId: employee.id })}
                >
                  <span
                    className={clsx(
                      "grid size-11 shrink-0 place-items-center rounded-xl text-sm font-bold text-on-primary",
                      AVATAR[index % AVATAR.length],
                    )}
                    aria-hidden="true"
                  >
                    {initials(employee.name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block break-words text-base font-semibold">{employee.name}</span>
                    <span className="mt-0.5 block text-sm text-muted">{employee.position}</span>
                  </span>
                </button>
                <dl className="mt-4 grid grid-cols-4 gap-2 text-center">
                  <Stat label="Всего" value={stats.total} />
                  <Stat label="Выполнено" value={stats.done} tone="text-done" />
                  <Stat label="В работе" value={stats.active} tone="text-primary" />
                  <Stat label="Просрочено" value={stats.overdue} tone={stats.overdue > 0 ? "text-late" : "text-ink"} />
                </dl>
                <div className="meter-track mt-4" aria-hidden="true">
                  <div className="h-full rounded-full bg-teal" style={{ width: `${completion}%` }} />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => openDialog({ type: "employee-view", employeeId: employee.id })}
                  >
                    Карточка
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => openDialog({ type: "employee-form", mode: "edit", employeeId: employee.id })}
                  >
                    Изменить
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => {
                      if (stats.active > 0) {
                        openDialog({ type: "blocked-employee", employeeId: employee.id, count: stats.active });
                        return;
                      }
                      openDialog({ type: "confirm-delete-employee", employeeId: employee.id });
                    }}
                  >
                    Удалить
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </AppShell>
  );
}

const AVATAR = ["bg-primary", "bg-done", "bg-violet-ink", "bg-calm"] as const;

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase() || "С";
}

function Stat({ label, value, tone = "text-ink" }: { label: string; value: number; tone?: string }) {
  return (
    <div className="min-w-0 rounded-lg bg-canvas px-0.5 py-2">
      <dt className="text-[11px] leading-tight text-muted">{label}</dt>
      <dd className={`mt-1 text-lg font-bold tabular-nums ${tone}`}>{value}</dd>
    </div>
  );
}

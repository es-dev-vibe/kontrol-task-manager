import { createFileRoute } from "@tanstack/react-router";
import { dueGroup, todayISO } from "@/lib/kontrol/dates";
import { priorityRank } from "@/lib/kontrol/labels";
import { useKontrol } from "@/lib/kontrol/store";
import type { DueGroup } from "@/lib/kontrol/dates";
import type { Task } from "@/lib/kontrol/types";
import { AppShell } from "@/components/kontrol/shell";
import { TaskLine } from "@/components/kontrol/task-line";

export const Route = createFileRoute("/deadlines")({ component: DeadlinesPage });

const GROUPS: Array<{ id: DueGroup; title: string; hint: string; edge: string; count: string }> = [
  { id: "overdue", title: "Просроченные", hint: "Срок уже прошёл", edge: "border-l-coral", count: "text-late" },
  { id: "today", title: "Срок сегодня", hint: "Нужно закрыть сегодня", edge: "border-l-orange", count: "text-soon" },
  { id: "soon", title: "Ближайшие 3 дня", hint: "Завтра и ещё два дня", edge: "border-l-primary", count: "text-primary" },
  { id: "later", title: "Позднее", hint: "Срок позже трёх дней", edge: "border-l-calm", count: "text-calm" },
];

function DeadlinesPage() {
  const tasks = useKontrol((state) => state.tasks);
  const employees = useKontrol((state) => state.employees);
  const dateFormat = useKontrol((state) => state.settings.dateFormat);
  const openDialog = useKontrol((state) => state.openDialog);
  const today = todayISO();

  const grouped = new Map<DueGroup, Task[]>();
  for (const group of GROUPS) grouped.set(group.id, []);
  for (const task of tasks) {
    const group = dueGroup(task.dueDate, task.status, today);
    if (!group) continue;
    grouped.get(group)?.push(task);
  }
  for (const list of grouped.values()) {
    list.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || priorityRank(b.priority) - priorityRank(a.priority));
  }

  return (
    <AppShell
      title="Контроль сроков"
      subtitle="Незавершённые задачи по группам. Просрочка — это срок раньше сегодняшней даты при статусе, отличном от «Выполнена»."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {GROUPS.map((group) => {
          const list = grouped.get(group.id) ?? [];
          return (
            <section key={group.id} className={`rounded-xl border-l-4 bg-surface p-4 shadow-card md:p-5 ${group.edge}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold tracking-tight text-ink">{group.title}</h2>
                  <p className="text-sm text-muted">{group.hint}</p>
                </div>
                <p className={`text-3xl font-bold tabular-nums ${group.count}`}>{list.length}</p>
              </div>
              {list.length === 0 ? (
                <p className="mt-4 text-sm text-muted">В этой группе нет задач.</p>
              ) : (
                <ul className="mt-2 divide-y divide-line">
                  {list.map((task) => (
                    <li key={task.id}>
                      <TaskLine
                        task={task}
                        employees={employees}
                        today={today}
                        dateFormat={dateFormat}
                        onOpen={() => openDialog({ type: "task-view", taskId: task.id })}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>
    </AppShell>
  );
}

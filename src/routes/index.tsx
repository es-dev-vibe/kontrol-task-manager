import { createFileRoute } from "@tanstack/react-router";
import { AlarmClock, CircleCheck, ListTodo, Timer } from "lucide-react";
import { formatDateTime, isOverdue, todayISO } from "@/lib/kontrol/dates";
import { PRIORITY_COLOR, STATUS_COLOR, priorityLabel, statusLabel } from "@/lib/kontrol/labels";
import { PRIORITY_ORDER, STATUS_ORDER } from "@/lib/kontrol/types";
import { useKontrol } from "@/lib/kontrol/store";
import { AppShell } from "@/components/kontrol/shell";
import { ChartBox } from "@/components/kontrol/chart-box";
import { TaskLine } from "@/components/kontrol/task-line";
import { StatCard } from "@/components/kontrol/ui";

export const Route = createFileRoute("/")({ component: OverviewPage });

function OverviewPage() {
  const tasks = useKontrol((state) => state.tasks);
  const employees = useKontrol((state) => state.employees);
  const history = useKontrol((state) => state.history);
  const dateFormat = useKontrol((state) => state.settings.dateFormat);
  const openDialog = useKontrol((state) => state.openDialog);
  const today = todayISO();

  const total = tasks.length;
  const done = tasks.filter((task) => task.status === "done").length;
  const active = tasks.filter((task) => task.status !== "done").length;
  const overdue = tasks.filter((task) => isOverdue(task.dueDate, task.status, today)).length;
  const completion = total ? Math.round((done / total) * 100) : 0;

  const byStatus = STATUS_ORDER.map((status) => ({
    name: statusLabel(status),
    value: tasks.filter((task) => task.status === status).length,
    fill: STATUS_COLOR[status],
  }));
  const byPriority = PRIORITY_ORDER.map((priority) => ({
    name: priorityLabel(priority),
    value: tasks.filter((task) => task.priority === priority).length,
    fill: PRIORITY_COLOR[priority],
  }));

  const upcoming = tasks
    .filter((task) => task.status !== "done" && task.dueDate >= today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.number - b.number)
    .slice(0, 5);
  const late = tasks
    .filter((task) => isOverdue(task.dueDate, task.status, today))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.number - b.number)
    .slice(0, 5);
  const recent = history.slice(0, 6);

  return (
    <AppShell title="Обзор" subtitle="Управление задачами без хаоса">
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard label="Всего задач" value={total} hint="В рабочем пространстве" icon={ListTodo} tone="calm" />
        <StatCard
          label="Выполнено"
          value={done}
          hint="Статус «Выполнена»"
          icon={CircleCheck}
          tone="teal"
          progress={completion}
        />
        <StatCard label="В работе" value={active} hint="Ещё не завершены" icon={Timer} tone="primary" />
        <StatCard
          label="Просрочено"
          value={overdue}
          hint="Срок раньше сегодня"
          icon={AlarmClock}
          tone={overdue ? "coral" : "calm"}
        />
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-2">
        <ChartBox title="Задачи по статусам" data={byStatus} />
        <ChartBox title="Задачи по приоритетам" data={byPriority} />
      </section>

      <section className="mt-4 grid gap-4 lg:grid-cols-2">
        <TaskBlock
          title="Ближайшие сроки"
          empty="Нет задач со сроком сегодня или позже."
          tasks={upcoming}
          employees={employees}
          today={today}
          dateFormat={dateFormat}
          accent="bg-primary"
          onOpen={(taskId) => openDialog({ type: "task-view", taskId })}
        />
        <TaskBlock
          title="Просроченные задачи"
          empty="Просроченных задач нет."
          tasks={late}
          employees={employees}
          today={today}
          dateFormat={dateFormat}
          accent="bg-coral"
          onOpen={(taskId) => openDialog({ type: "task-view", taskId })}
        />
      </section>

      <section className="mt-4 rounded-xl bg-surface p-4 shadow-card md:p-5">
        <h2 className="text-base font-semibold tracking-tight text-ink">Последние изменения</h2>
        {recent.length === 0 ? (
          <p className="mt-3 text-sm text-muted">История пока пуста.</p>
        ) : (
          <ul className="mt-2 divide-y divide-line">
            {recent.map((entry) => {
              const task = entry.entityType === "task" ? tasks.find((item) => item.id === entry.entityId) : undefined;
              const employee =
                entry.entityType === "employee" ? employees.find((item) => item.id === entry.entityId) : undefined;
              const open = task
                ? () => openDialog({ type: "task-view", taskId: task.id })
                : employee
                  ? () => openDialog({ type: "employee-view", employeeId: employee.id })
                  : null;
              const body = (
                <>
                  <span className="block text-sm font-medium text-ink">{entry.summary}</span>
                  <span className="mt-1 block text-xs text-muted">{formatDateTime(entry.at, dateFormat)}</span>
                </>
              );
              return (
                <li key={entry.id} className="py-1">
                  {open ? (
                    <button type="button" onClick={open} className="w-full rounded-lg px-2 py-2 text-left hover:bg-canvas">
                      {body}
                    </button>
                  ) : (
                    <div className="px-2 py-2">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </AppShell>
  );
}

function TaskBlock({
  title,
  empty,
  tasks,
  employees,
  today,
  dateFormat,
  accent,
  onOpen,
}: {
  title: string;
  empty: string;
  tasks: ReturnType<typeof useKontrol.getState>["tasks"];
  employees: ReturnType<typeof useKontrol.getState>["employees"];
  today: string;
  dateFormat: Parameters<typeof TaskLine>[0]["dateFormat"];
  accent: string;
  onOpen: (taskId: string) => void;
}) {
  return (
    <section className="rounded-xl bg-surface p-4 shadow-card md:p-5">
      <div className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${accent}`} aria-hidden="true" />
        <h2 className="text-base font-semibold tracking-tight text-ink">{title}</h2>
      </div>
      {tasks.length === 0 ? (
        <p className="mt-3 text-sm text-muted">{empty}</p>
      ) : (
        <ul className="mt-1 divide-y divide-line">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskLine
                task={task}
                employees={employees}
                today={today}
                dateFormat={dateFormat}
                onOpen={() => onOpen(task.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

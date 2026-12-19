import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, Pencil, Trash2 } from "lucide-react";
import { dueGroup, formatDate, formatDateTime, isOverdue, localDateOfInstant, todayISO } from "@/lib/kontrol/dates";
import { taskCode } from "@/lib/kontrol/labels";
import { assigneeName, filterTasks, filtersActive, isStatus, sortTasks } from "@/lib/kontrol/report";
import { useKontrol } from "@/lib/kontrol/store";
import { PRIORITY_ORDER, STATUS_ORDER } from "@/lib/kontrol/types";
import type { SortDir, SortKey, Status } from "@/lib/kontrol/types";
import { priorityLabel, statusLabel } from "@/lib/kontrol/labels";
import { AppShell } from "@/components/kontrol/shell";
import { Button, EmptyState, FilterNote, FilterSelect, PriorityBadge, StatusBadge } from "@/components/kontrol/ui";
import { dueTextClass } from "@/components/kontrol/task-line";
import { clsx } from "clsx";

export const Route = createFileRoute("/tasks")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
    status: typeof search.status === "string" ? search.status : "",
    assignee: typeof search.assignee === "string" ? search.assignee : "",
    priority: typeof search.priority === "string" ? search.priority : "",
    due: typeof search.due === "string" ? search.due : "",
  }),
  component: TasksPage,
});

function TasksPage() {
  const search = Route.useSearch();
  const tasks = useKontrol((state) => state.tasks);
  const employees = useKontrol((state) => state.employees);
  const dateFormat = useKontrol((state) => state.settings.dateFormat);
  const openDialog = useKontrol((state) => state.openDialog);
  const setTaskStatus = useKontrol((state) => state.setTaskStatus);
  const [query, setQuery] = useState(search.q);
  const [status, setStatus] = useState(search.status);
  const [assignee, setAssignee] = useState(search.assignee);
  const [priority, setPriority] = useState(search.priority);
  const [due, setDue] = useState(search.due);
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({ key: "due", dir: "asc" });
  const today = todayISO();

  useEffect(() => {
    if (search.assignee) setAssignee(search.assignee);
    if (search.status) setStatus(search.status);
    if (search.priority) setPriority(search.priority);
    if (search.due) setDue(search.due);
    if (search.q) setQuery(search.q);
  }, [search.assignee, search.status, search.priority, search.due, search.q]);

  const filters = { q: query, status, assignee, priority, due };
  const active = filtersActive(filters);
  const rows = useMemo(
    () => sortTasks(filterTasks(tasks, filters, today), sort.key, sort.dir),
    [tasks, query, status, assignee, priority, due, sort, today],
  );

  const note = !active
    ? "Фильтры не применены"
    : rows.length > 0
      ? `Найдены задачи: ${rows.length}`
      : "Ничего не найдено";

  const reset = () => {
    setQuery("");
    setStatus("");
    setAssignee("");
    setPriority("");
    setDue("");
  };

  const toggleSort = (key: SortKey) => {
    setSort((current) =>
      current.key === key ? { key, dir: current.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" },
    );
  };

  return (
    <AppShell
      title="Все задачи"
      subtitle="Реестр поручений: поиск, фильтры, сроки и статусы."
      actions={
        <Button onClick={() => openDialog({ type: "task-form", mode: "create" })}>Добавить задачу</Button>
      }
    >
      <div className="rounded-xl bg-surface p-4 shadow-card">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <label className="sm:col-span-2 lg:col-span-3">
            <span className="mb-1.5 block text-sm font-medium">Поиск по названию</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Например, отчёт"
              className="h-11 w-full rounded-lg border border-line bg-canvas px-3 text-sm transition-colors hover:border-primary/35"
            />
          </label>
          <label>
            <span className="mb-1.5 block text-sm font-medium">Статус</span>
            <FilterSelect value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Фильтр по статусу">
              <option value="">Все статусы</option>
              {STATUS_ORDER.map((item) => (
                <option key={item} value={item}>
                  {statusLabel(item)}
                </option>
              ))}
            </FilterSelect>
          </label>
          <label>
            <span className="mb-1.5 block text-sm font-medium">Ответственный</span>
            <FilterSelect
              value={assignee}
              onChange={(event) => setAssignee(event.target.value)}
              aria-label="Фильтр по ответственному"
            >
              <option value="">Все сотрудники</option>
              {employees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.name}
                </option>
              ))}
            </FilterSelect>
          </label>
          <label>
            <span className="mb-1.5 block text-sm font-medium">Приоритет</span>
            <FilterSelect
              value={priority}
              onChange={(event) => setPriority(event.target.value)}
              aria-label="Фильтр по приоритету"
            >
              <option value="">Все приоритеты</option>
              {PRIORITY_ORDER.map((item) => (
                <option key={item} value={item}>
                  {priorityLabel(item)}
                </option>
              ))}
            </FilterSelect>
          </label>
          <label>
            <span className="mb-1.5 block text-sm font-medium">Срок</span>
            <FilterSelect value={due} onChange={(event) => setDue(event.target.value)} aria-label="Фильтр по сроку">
              <option value="">Все сроки</option>
              <option value="overdue">Просроченные</option>
              <option value="today">Срок сегодня</option>
              <option value="soon">Ближайшие 3 дня</option>
              <option value="later">Позднее</option>
            </FilterSelect>
          </label>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <FilterNote>{note}</FilterNote>
        <div className="flex flex-wrap gap-2">
          <SortButton label="Срок" active={sort.key === "due"} dir={sort.dir} onClick={() => toggleSort("due")} />
          <SortButton
            label="Дата создания"
            active={sort.key === "created"}
            dir={sort.dir}
            onClick={() => toggleSort("created")}
          />
          <SortButton
            label="Приоритет"
            active={sort.key === "priority"}
            dir={sort.dir}
            onClick={() => toggleSort("priority")}
          />
          <Button variant="secondary" onClick={reset} disabled={!active}>
            Сбросить фильтры
          </Button>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            title={active ? "Ничего не найдено" : "Задач пока нет"}
            text={
              active
                ? "Нет задач по выбранным условиям. Сбросьте фильтры или измените запрос."
                : "Добавьте первую задачу, чтобы начать контроль исполнения."
            }
          />
        </div>
      ) : (
        <>
          <ul className="mt-4 grid gap-3 lg:hidden">
            {rows.map((task) => (
              <li key={task.id} className={clsx("rounded-xl border-l-4 bg-surface p-4 shadow-card", rowEdge(task.status, task.dueDate, today))}>
                <button
                  type="button"
                  className="w-full text-left"
                  onClick={() => openDialog({ type: "task-view", taskId: task.id })}
                >
                  <span className="text-xs font-semibold tracking-wide text-muted">{taskCode(task.number)}</span>
                  <span className="mt-1 block break-words font-semibold">{task.title}</span>
                  <span className="mt-1 block text-sm text-muted">{assigneeName(task, employees)}</span>
                </button>
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
                  <p>
                    <span className="block text-xs text-muted">Создана</span>
                    <span className="tabular-nums">{formatDateTime(task.createdAt, dateFormat)}</span>
                  </p>
                  <p>
                    <span className="block text-xs text-muted">Срок</span>
                    <span className={clsx("tabular-nums", dueTextClass(task.dueDate, task.status, today))}>
                      {formatDate(task.dueDate, dateFormat)}
                    </span>
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <PriorityBadge priority={task.priority} />
                  <StatusBadge status={task.status} />
                </div>
                <label className="mt-3 block">
                  <span className="mb-1 block text-xs text-muted">Статус</span>
                  <FilterSelect
                    aria-label={`Статус задачи ${task.title}`}
                    value={task.status}
                    onChange={(event) => {
                      if (isStatus(event.target.value)) setTaskStatus(task.id, event.target.value);
                    }}
                  >
                    {STATUS_ORDER.map((item) => (
                      <option key={item} value={item}>
                        {statusLabel(item)}
                      </option>
                    ))}
                  </FilterSelect>
                </label>
                <div className="mt-3 flex gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => openDialog({ type: "task-form", mode: "edit", taskId: task.id })}
                  >
                    Изменить
                  </Button>
                  <Button variant="danger" onClick={() => openDialog({ type: "confirm-delete-task", taskId: task.id })}>
                    Удалить
                  </Button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 hidden overflow-hidden rounded-xl bg-surface shadow-card lg:block">
            <table className="w-full table-fixed text-left text-sm">
              <thead className="bg-canvas text-xs font-semibold tracking-wide text-muted uppercase">
                <tr>
                  <th className="w-24 px-4 py-3 font-semibold">ID</th>
                  <th className="px-3 py-3 font-semibold">Название</th>
                  <th className="w-40 px-3 py-3 font-semibold">Ответственный</th>
                  <th className="w-32 px-3 py-3 font-semibold">Срок</th>
                  <th className="w-40 px-3 py-3 font-semibold">Статус</th>
                  <th className="w-24 px-1 py-3 font-semibold">Действия</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((task) => (
                  <tr key={task.id} className="border-t border-line transition-colors hover:bg-primary-soft/50">
                    <td className="px-4 py-3 align-top text-xs font-semibold tracking-wide text-muted tabular-nums">
                      {taskCode(task.number)}
                    </td>
                    <td className="overflow-hidden px-3 py-3 align-top">
                      <button
                        type="button"
                        className="block w-full truncate text-left font-semibold text-ink hover:text-primary"
                        onClick={() => openDialog({ type: "task-view", taskId: task.id })}
                      >
                        {task.title}
                      </button>
                      <span className="mt-1.5 flex flex-wrap items-center gap-2">
                        <PriorityBadge priority={task.priority} />
                        <span className="text-xs text-muted tabular-nums">
                          создана {formatDate(localDateOfInstant(task.createdAt), dateFormat)}
                        </span>
                      </span>
                    </td>
                    <td className="truncate px-3 py-3 align-top">{assigneeName(task, employees)}</td>
                    <td className={clsx("px-3 py-3 align-top tabular-nums", dueTextClass(task.dueDate, task.status, today))}>
                      {formatDate(task.dueDate, dateFormat)}
                    </td>
                    <td className="px-3 py-3 align-top">
                      <select
                        aria-label={`Статус задачи ${task.title}`}
                        value={task.status}
                        onChange={(event) => {
                          if (isStatus(event.target.value)) setTaskStatus(task.id, event.target.value);
                        }}
                        className="h-11 w-full rounded-lg border border-line bg-surface px-2 text-sm"
                      >
                        {STATUS_ORDER.map((item) => (
                          <option key={item} value={item}>
                            {statusLabel(item)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-1 py-3 align-top">
                      <div className="flex">
                        <button
                          type="button"
                          className="inline-flex size-11 items-center justify-center rounded-lg text-primary hover:bg-primary-soft"
                          aria-label={`Редактировать ${task.title}`}
                          onClick={() => openDialog({ type: "task-form", mode: "edit", taskId: task.id })}
                        >
                          <Pencil className="size-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="inline-flex size-11 items-center justify-center rounded-lg text-late hover:bg-late-soft"
                          aria-label={`Удалить ${task.title}`}
                          onClick={() => openDialog({ type: "confirm-delete-task", taskId: task.id })}
                        >
                          <Trash2 className="size-4" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      <p className="mt-3 text-xs text-muted">
        В таблице показаны основные поля. Описание и комментарий открываются в карточке задачи.
      </p>
    </AppShell>
  );
}

function rowEdge(status: Status, dueDate: string, today: string) {
  if (isOverdue(dueDate, status, today)) return "border-l-coral";
  const group = dueGroup(dueDate, status, today);
  if (group === "today") return "border-l-orange";
  if (status === "done") return "border-l-teal";
  if (status === "new") return "border-l-violet";
  if (status === "review") return "border-l-orange";
  return "border-l-primary";
}

function SortButton({
  label,
  active,
  dir,
  onClick,
}: {
  label: string;
  active: boolean;
  dir: SortDir;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        active
          ? "inline-flex h-11 items-center gap-1 rounded-lg bg-primary px-3 text-sm font-semibold text-on-primary shadow-primary"
          : "inline-flex h-11 items-center gap-1 rounded-lg border border-line bg-surface px-3 text-sm font-medium hover:bg-primary-soft"
      }
    >
      {label}
      {active ? (
        dir === "asc" ? (
          <ArrowUp className="size-4" aria-hidden="true" />
        ) : (
          <ArrowDown className="size-4" aria-hidden="true" />
        )
      ) : null}
    </button>
  );
}

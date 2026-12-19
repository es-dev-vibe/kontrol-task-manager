import { dueGroup, inRange, localDateOfInstant, periodRange } from "./dates.ts";
import { priorityLabel, priorityRank, PRIORITY_COLOR, statusLabel, STATUS_COLOR } from "./labels.ts";
import { PRIORITY_ORDER, STATUS_ORDER } from "./types.ts";
import type {
  Employee,
  HistoryEntry,
  HistoryFilters,
  PeriodPreset,
  Priority,
  SortDir,
  SortKey,
  Status,
  Task,
  TaskFilters,
} from "./types.ts";

export function assigneeName(task: Task, employees: Employee[]): string {
  return employees.find((employee) => employee.id === task.assigneeId)?.name ?? (task.assigneeFallback || "Не назначен");
}

export function openTaskCount(tasks: Task[], employeeId: string): number {
  return tasks.filter((task) => task.assigneeId === employeeId && task.status !== "done").length;
}

export function employeeWorkload(tasks: Task[], employeeId: string, today: string) {
  const own = tasks.filter((task) => task.assigneeId === employeeId);
  return {
    total: own.length,
    done: own.filter((task) => task.status === "done").length,
    active: own.filter((task) => task.status !== "done").length,
    overdue: own.filter((task) => task.status !== "done" && task.dueDate < today).length,
  };
}

export function filtersActive(filters: TaskFilters): boolean {
  return Boolean(filters.q.trim() || filters.status || filters.assignee || filters.priority || filters.due);
}

export function filterTasks(tasks: Task[], filters: TaskFilters, today: string): Task[] {
  const query = filters.q.trim().toLocaleLowerCase("ru");
  return tasks.filter((task) => {
    if (query && !task.title.toLocaleLowerCase("ru").includes(query)) return false;
    if (filters.status && task.status !== filters.status) return false;
    if (filters.assignee && task.assigneeId !== filters.assignee) return false;
    if (filters.priority && task.priority !== filters.priority) return false;
    if (filters.due && dueGroup(task.dueDate, task.status, today) !== filters.due) return false;
    return true;
  });
}

export function sortTasks(tasks: Task[], key: SortKey, dir: SortDir): Task[] {
  const sign = dir === "asc" ? 1 : -1;
  return [...tasks].sort((a, b) => {
    let result = 0;
    if (key === "due") result = a.dueDate.localeCompare(b.dueDate);
    else if (key === "created") result = a.createdAt.localeCompare(b.createdAt);
    else result = priorityRank(a.priority) - priorityRank(b.priority);
    if (result === 0) result = a.number - b.number;
    return result * sign;
  });
}

export type ChartRow = { name: string; value: number; fill: string };

export type LoadRow = { id: string; name: string; count: number };

export type ReportModel = {
  range: { from: string; to: string } | null;
  created: Task[];
  completed: Task[];
  unfinished: number;
  overdue: number;
  percent: number | null;
  byStatus: ChartRow[];
  byPriority: ChartRow[];
  load: LoadRow[];
  exportTasks: Task[];
  empty: boolean;
};

export function buildReport(
  tasks: Task[],
  employees: Employee[],
  preset: PeriodPreset,
  customFrom: string,
  customTo: string,
  today: string,
): ReportModel {
  const range = periodRange(preset, customFrom, customTo, today);
  if (!range) {
    return {
      range: null,
      created: [],
      completed: [],
      unfinished: 0,
      overdue: 0,
      percent: null,
      byStatus: [],
      byPriority: [],
      load: [],
      exportTasks: [],
      empty: true,
    };
  }

  const created = tasks.filter((task) => inRange(localDateOfInstant(task.createdAt), range.from, range.to));
  const completed = tasks.filter(
    (task) => task.completedAt && inRange(localDateOfInstant(task.completedAt), range.from, range.to),
  );
  const unfinished = created.filter((task) => task.status !== "done").length;
  const overdue = created.filter((task) => task.status !== "done" && task.dueDate < today).length;
  const doneAmong = created.filter((task) => task.status === "done").length;
  const percent = created.length === 0 ? null : Math.round((doneAmong / created.length) * 100);

  const byStatus = STATUS_ORDER.map((status) => ({
    name: statusLabel(status),
    value: created.filter((task) => task.status === status).length,
    fill: STATUS_COLOR[status],
  }));
  const byPriority = PRIORITY_ORDER.map((priority) => ({
    name: priorityLabel(priority),
    value: created.filter((task) => task.priority === priority).length,
    fill: PRIORITY_COLOR[priority],
  }));

  const buckets = new Map<string, LoadRow>();
  for (const task of created) {
    const employee = employees.find((item) => item.id === task.assigneeId);
    const name = employee?.name ?? (task.assigneeFallback || "Не назначен");
    const current = buckets.get(task.assigneeId);
    buckets.set(task.assigneeId, {
      id: task.assigneeId,
      name,
      count: (current?.count ?? 0) + 1,
    });
  }
  const load = [...buckets.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "ru"));

  const seen = new Set<string>();
  const exportTasks: Task[] = [];
  for (const task of [...created, ...completed]) {
    if (seen.has(task.id)) continue;
    seen.add(task.id);
    exportTasks.push(task);
  }
  exportTasks.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.number - b.number);

  return {
    range,
    created,
    completed,
    unfinished,
    overdue,
    percent,
    byStatus,
    byPriority,
    load,
    exportTasks,
    empty: created.length === 0 && completed.length === 0,
  };
}

export function historyFiltersActive(filters: HistoryFilters): boolean {
  return Boolean(filters.q.trim() || filters.action || filters.preset !== "all");
}

export function filterHistory(
  entries: HistoryEntry[],
  filters: HistoryFilters,
  today: string,
): { rows: HistoryEntry[]; invalidPeriod: boolean } {
  const query = filters.q.trim().toLocaleLowerCase("ru");
  let range: { from: string; to: string } | null = null;
  if (filters.preset !== "all") {
    range = periodRange(filters.preset, filters.from, filters.to, today);
    if (!range) return { rows: [], invalidPeriod: true };
  }
  const rows = entries.filter((entry) => {
    if (filters.action && entry.action !== filters.action) return false;
    if (range && !inRange(localDateOfInstant(entry.at), range.from, range.to)) return false;
    if (!query) return true;
    const haystack = [entry.summary, entry.entityName, entry.oldValue ?? "", entry.newValue ?? "", entry.field ?? ""]
      .join(" ")
      .toLocaleLowerCase("ru");
    return haystack.includes(query);
  });
  return { rows, invalidPeriod: false };
}

export function isStatus(value: string): value is Status {
  return (STATUS_ORDER as readonly string[]).includes(value);
}

export function isPriority(value: string): value is Priority {
  return (PRIORITY_ORDER as readonly string[]).includes(value);
}

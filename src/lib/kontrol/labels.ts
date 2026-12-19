import type { HistoryAction, Priority, Status } from "./types.ts";

export function statusLabel(status: Status): string {
  switch (status) {
    case "new":
      return "Новая";
    case "progress":
      return "В работе";
    case "review":
      return "На проверке";
    case "done":
      return "Выполнена";
  }
}

export function priorityLabel(priority: Priority): string {
  switch (priority) {
    case "low":
      return "Низкий";
    case "medium":
      return "Средний";
    case "high":
      return "Высокий";
  }
}

export function historyActionLabel(action: HistoryAction): string {
  switch (action) {
    case "task_create":
      return "Создание задачи";
    case "task_edit":
      return "Редактирование задачи";
    case "task_status":
      return "Изменение статуса";
    case "task_due":
      return "Изменение срока";
    case "task_delete":
      return "Удаление задачи";
    case "employee_create":
      return "Создание сотрудника";
    case "employee_edit":
      return "Редактирование сотрудника";
    case "employee_delete":
      return "Удаление сотрудника";
  }
}

export function taskCode(number: number): string {
  return `К-${String(number).padStart(4, "0")}`;
}

export const STATUS_COLOR: Record<Status, string> = {
  new: "var(--color-chart-violet)",
  progress: "var(--color-chart-blue)",
  review: "var(--color-chart-amber)",
  done: "var(--color-chart-teal)",
};

export const PRIORITY_COLOR: Record<Priority, string> = {
  low: "var(--color-chart-slate)",
  medium: "var(--color-chart-amber)",
  high: "var(--color-chart-rose)",
};

const PRIORITY_RANK: Record<Priority, number> = { low: 0, medium: 1, high: 2 };

export function priorityRank(priority: Priority): number {
  return PRIORITY_RANK[priority];
}

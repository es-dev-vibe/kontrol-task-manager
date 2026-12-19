import { isValidISODate } from "./dates.ts";
import { HISTORY_ACTIONS, PRIORITY_ORDER, STATUS_ORDER } from "./types.ts";
import type { Employee, HistoryEntry, Persisted, Settings, Task } from "./types.ts";

/** Единственная точка чтения и записи. Позже её можно заменить серверным API. */
export const STORAGE_KEY = "kontrol-workspace-v1";

const STATUSES = new Set<string>(STATUS_ORDER);
const PRIORITIES = new Set<string>(PRIORITY_ORDER);
const ACTIONS = new Set<string>(HISTORY_ACTIONS);

function isEmployee(value: unknown): value is Employee {
  if (!value || typeof value !== "object") return false;
  const item = value as Employee;
  return typeof item.id === "string" && typeof item.name === "string" && typeof item.position === "string";
}

function isTask(value: unknown): value is Task {
  if (!value || typeof value !== "object") return false;
  const item = value as Task;
  return (
    typeof item.id === "string" &&
    typeof item.number === "number" &&
    typeof item.title === "string" &&
    typeof item.description === "string" &&
    typeof item.assigneeId === "string" &&
    typeof item.assigneeFallback === "string" &&
    typeof item.createdAt === "string" &&
    isValidISODate(item.dueDate) &&
    PRIORITIES.has(item.priority) &&
    STATUSES.has(item.status) &&
    typeof item.comment === "string" &&
    (item.completedAt === null || typeof item.completedAt === "string")
  );
}

function isHistory(value: unknown): value is HistoryEntry {
  if (!value || typeof value !== "object") return false;
  const item = value as HistoryEntry;
  return (
    typeof item.id === "string" &&
    typeof item.at === "string" &&
    ACTIONS.has(item.action) &&
    (item.entityType === "task" || item.entityType === "employee") &&
    typeof item.entityId === "string" &&
    typeof item.entityName === "string" &&
    (item.field === null || typeof item.field === "string") &&
    (item.oldValue === null || typeof item.oldValue === "string") &&
    (item.newValue === null || typeof item.newValue === "string") &&
    typeof item.summary === "string"
  );
}

function isSettings(value: unknown): value is Settings {
  if (!value || typeof value !== "object") return false;
  const item = value as Settings;
  return (
    typeof item.organizationName === "string" &&
    typeof item.currentUserName === "string" &&
    (item.dateFormat === "dmy" || item.dateFormat === "iso" || item.dateFormat === "long")
  );
}

export function isPersisted(value: unknown): value is Persisted {
  if (!value || typeof value !== "object") return false;
  const item = value as Persisted;
  return (
    item.version === 1 &&
    item.initialized === true &&
    Array.isArray(item.employees) &&
    item.employees.every(isEmployee) &&
    Array.isArray(item.tasks) &&
    item.tasks.every(isTask) &&
    Array.isArray(item.history) &&
    item.history.every(isHistory) &&
    isSettings(item.settings) &&
    typeof item.nextTaskNumber === "number" &&
    typeof item.nextEmployeeNumber === "number"
  );
}

export function loadState():
  | { status: "empty" }
  | { status: "ok"; data: Persisted }
  | { status: "error" } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { status: "empty" };
    const parsed: unknown = JSON.parse(raw);
    if (!isPersisted(parsed)) return { status: "error" };
    return { status: "ok", data: parsed };
  } catch {
    return { status: "error" };
  }
}

export function saveState(data: Persisted): string | null {
  try {
    const json = JSON.stringify(data);
    localStorage.setItem(STORAGE_KEY, json);
    if (localStorage.getItem(STORAGE_KEY) !== json) {
      return "Не удалось подтвердить сохранение данных.";
    }
    return null;
  } catch {
    return "Не удалось сохранить данные в браузере. Изменения могут пропасть после обновления страницы.";
  }
}

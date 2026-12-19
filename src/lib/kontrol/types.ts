export const STATUS_ORDER = ["new", "progress", "review", "done"] as const;
export type Status = (typeof STATUS_ORDER)[number];

export const PRIORITY_ORDER = ["low", "medium", "high"] as const;
export type Priority = (typeof PRIORITY_ORDER)[number];

export const HISTORY_ACTIONS = [
  "task_create",
  "task_edit",
  "task_status",
  "task_due",
  "task_delete",
  "employee_create",
  "employee_edit",
  "employee_delete",
] as const;
export type HistoryAction = (typeof HISTORY_ACTIONS)[number];

export type DateFormatId = "dmy" | "iso" | "long";

export type Employee = {
  id: string;
  name: string;
  position: string;
};

export type Task = {
  id: string;
  number: number;
  title: string;
  description: string;
  assigneeId: string;
  assigneeFallback: string;
  createdAt: string;
  dueDate: string;
  priority: Priority;
  status: Status;
  comment: string;
  completedAt: string | null;
};

export type HistoryEntry = {
  id: string;
  at: string;
  action: HistoryAction;
  entityType: "task" | "employee";
  entityId: string;
  entityName: string;
  field: string | null;
  oldValue: string | null;
  newValue: string | null;
  summary: string;
};

export type Settings = {
  organizationName: string;
  currentUserName: string;
  dateFormat: DateFormatId;
};

export type Persisted = {
  version: 1;
  initialized: true;
  employees: Employee[];
  tasks: Task[];
  history: HistoryEntry[];
  settings: Settings;
  nextTaskNumber: number;
  nextEmployeeNumber: number;
};

export type TaskInput = {
  title: string;
  description: string;
  assigneeId: string;
  dueDate: string;
  priority: Priority;
  status: Status;
  comment: string;
};

export type EmployeeInput = {
  name: string;
  position: string;
};

export type FieldErrors = Partial<
  Record<"title" | "assigneeId" | "dueDate" | "name" | "position" | "organizationName" | "currentUserName", string>
>;

export type DialogState =
  | { type: "none" }
  | { type: "task-view"; taskId: string }
  | { type: "task-form"; mode: "create" }
  | { type: "task-form"; mode: "edit"; taskId: string }
  | { type: "employee-view"; employeeId: string }
  | { type: "employee-form"; mode: "create" }
  | { type: "employee-form"; mode: "edit"; employeeId: string }
  | { type: "confirm-delete-task"; taskId: string }
  | { type: "confirm-delete-employee"; employeeId: string }
  | { type: "blocked-employee"; employeeId: string; count: number }
  | { type: "confirm-restore" }
  | { type: "confirm-reset" };

export type TaskFilters = {
  q: string;
  status: string;
  assignee: string;
  priority: string;
  due: string;
};

export type SortKey = "due" | "created" | "priority";
export type SortDir = "asc" | "desc";

export type PeriodPreset = "week" | "month" | "30" | "custom";

export type HistoryFilters = {
  q: string;
  action: string;
  preset: "all" | PeriodPreset;
  from: string;
  to: string;
};

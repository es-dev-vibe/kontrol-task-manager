import { create } from "zustand";
import { formatDate } from "./dates.ts";
import { priorityLabel, statusLabel } from "./labels.ts";
import { buildDemo } from "./seed.ts";
import { loadState, saveState } from "./storage.ts";
import type {
  DialogState,
  Employee,
  EmployeeInput,
  FieldErrors,
  HistoryEntry,
  Persisted,
  Settings,
  Status,
  Task,
  TaskInput,
} from "./types.ts";

type Store = Persisted & {
  booted: boolean;
  storageError: string | null;
  dialog: DialogState;
  boot: () => void;
  openDialog: (dialog: DialogState) => void;
  closeDialog: () => void;
  dismissStorageError: () => void;
  createTask: (input: TaskInput) => { ok: true; id: string } | { ok: false; errors: FieldErrors };
  updateTask: (id: string, input: TaskInput) => { ok: true } | { ok: false; errors: FieldErrors };
  setTaskStatus: (id: string, status: Status) => void;
  deleteTask: (id: string) => void;
  createEmployee: (input: EmployeeInput) => { ok: true; id: string } | { ok: false; errors: FieldErrors };
  updateEmployee: (id: string, input: EmployeeInput) => { ok: true } | { ok: false; errors: FieldErrors };
  deleteEmployee: (id: string) => { ok: true } | { ok: false; count: number };
  updateSettings: (patch: Partial<Settings>) => string | null;
  restoreDemo: () => void;
  resetAll: () => void;
};

const EMPTY_SETTINGS: Settings = {
  organizationName: "ООО «НордСервис»",
  currentUserName: "Анна Соколова",
  dateFormat: "dmy",
};

let bootStarted = false;
let historySeq = 0;

function historyId(): string {
  historySeq += 1;
  return `h-${Date.now().toString(36)}-${historySeq}`;
}

function quote(value: string): string {
  return `«${value}»`;
}

function blank(value: string): string {
  return value.trim() ? value.trim() : "—";
}

function validateTask(input: TaskInput, employees: Employee[], previousAssigneeId?: string): FieldErrors | null {
  const errors: FieldErrors = {};
  if (!input.title.trim()) errors.title = "Укажите название задачи.";
  const knownAssignee = employees.some((employee) => employee.id === input.assigneeId);
  const keptAssignee = Boolean(previousAssigneeId) && input.assigneeId === previousAssigneeId;
  if (!input.assigneeId || (!knownAssignee && !keptAssignee)) {
    errors.assigneeId = "Выберите ответственного.";
  }
  if (!input.dueDate || !/^\d{4}-\d{2}-\d{2}$/.test(input.dueDate)) {
    errors.dueDate = "Укажите корректный срок исполнения.";
  } else {
    const [year, month, day] = input.dueDate.split("-").map(Number);
    const date = new Date(year || 0, (month || 1) - 1, day || 1);
    if (date.getFullYear() !== year || date.getMonth() !== (month || 1) - 1 || date.getDate() !== day) {
      errors.dueDate = "Укажите корректный срок исполнения.";
    }
  }
  return Object.keys(errors).length ? errors : null;
}

function validateEmployee(input: EmployeeInput): FieldErrors | null {
  const errors: FieldErrors = {};
  if (!input.name.trim()) errors.name = "Укажите имя сотрудника.";
  if (!input.position.trim()) errors.position = "Укажите должность.";
  return Object.keys(errors).length ? errors : null;
}

export const useKontrol = create<Store>((set, get) => {
  const apply = (data: Persisted, dialog?: DialogState) => {
    const storageError = saveState(data);
    set({
      ...data,
      storageError,
      ...(dialog ? { dialog } : {}),
    });
  };

  const employeeName = (id: string) =>
    get().employees.find((employee) => employee.id === id)?.name ?? "Не назначен";

  const makeEntry = (
    partial: Omit<HistoryEntry, "id" | "at"> & { at?: string },
  ): HistoryEntry => ({
    id: historyId(),
    at: partial.at ?? new Date().toISOString(),
    action: partial.action,
    entityType: partial.entityType,
    entityId: partial.entityId,
    entityName: partial.entityName,
    field: partial.field,
    oldValue: partial.oldValue,
    newValue: partial.newValue,
    summary: partial.summary,
  });

  return {
    version: 1,
    initialized: true,
    employees: [],
    tasks: [],
    history: [],
    settings: EMPTY_SETTINGS,
    nextTaskNumber: 1001,
    nextEmployeeNumber: 1,
    booted: false,
    storageError: null,
    dialog: { type: "none" },

    boot: () => {
      if (bootStarted || typeof window === "undefined") return;
      bootStarted = true;
      try {
        const loaded = loadState();
        if (loaded.status === "ok") {
          set({ ...loaded.data, booted: true, storageError: null, dialog: { type: "none" } });
          return;
        }
        const demo = buildDemo();
        const storageError = saveState(demo);
        set({
          ...demo,
          booted: true,
          dialog: { type: "none" },
          storageError:
            loaded.status === "error"
              ? storageError ??
                "Сохранённые данные повреждены или недоступны. Загружен демонстрационный набор."
              : storageError,
        });
      } catch {
        const demo = buildDemo();
        set({
          ...demo,
          booted: true,
          dialog: { type: "none" },
          storageError: "Не удалось прочитать сохранённые данные. Показан демонстрационный набор.",
        });
      }
    },

    openDialog: (dialog) => set({ dialog }),
    closeDialog: () => set({ dialog: { type: "none" } }),
    dismissStorageError: () => set({ storageError: null }),

    createTask: (input) => {
      const state = get();
      const errors = validateTask(input, state.employees);
      if (errors) return { ok: false, errors };
      const assignee = state.employees.find((employee) => employee.id === input.assigneeId);
      const now = new Date().toISOString();
      const task: Task = {
        id: `task-${state.nextTaskNumber}`,
        number: state.nextTaskNumber,
        title: input.title.trim(),
        description: input.description.trim(),
        assigneeId: input.assigneeId,
        assigneeFallback: assignee?.name ?? "",
        createdAt: now,
        dueDate: input.dueDate,
        priority: input.priority,
        status: input.status,
        comment: input.comment.trim(),
        completedAt: input.status === "done" ? now : null,
      };
      const entry = makeEntry({
        action: "task_create",
        entityType: "task",
        entityId: task.id,
        entityName: task.title,
        field: null,
        oldValue: null,
        newValue: null,
        summary: `${quote(task.title)} — задача создана`,
      });
      apply({
        ...snapshot(state),
        tasks: [task, ...state.tasks],
        history: [entry, ...state.history],
        nextTaskNumber: state.nextTaskNumber + 1,
      });
      return { ok: true, id: task.id };
    },

    updateTask: (id, input) => {
      const state = get();
      const current = state.tasks.find((task) => task.id === id);
      if (!current) return { ok: false, errors: { title: "Задача не найдена." } };
      const errors = validateTask(input, state.employees, current.assigneeId);
      if (errors) return { ok: false, errors };
      const assignee = state.employees.find((employee) => employee.id === input.assigneeId);
      const next: Task = {
        ...current,
        title: input.title.trim(),
        description: input.description.trim(),
        assigneeId: input.assigneeId,
        assigneeFallback: assignee?.name ?? current.assigneeFallback,
        dueDate: input.dueDate,
        priority: input.priority,
        status: input.status,
        comment: input.comment.trim(),
        completedAt:
          input.status === "done"
            ? current.status === "done" && current.completedAt
              ? current.completedAt
              : new Date().toISOString()
            : null,
      };
      const events: HistoryEntry[] = [];
      const name = next.title;
      if (current.status !== next.status) {
        events.push(
          makeEntry({
            action: "task_status",
            entityType: "task",
            entityId: current.id,
            entityName: name,
            field: "Статус",
            oldValue: statusLabel(current.status),
            newValue: statusLabel(next.status),
            summary: `${quote(name)} — статус изменён с ${quote(statusLabel(current.status))} на ${quote(statusLabel(next.status))}`,
          }),
        );
      }
      if (current.dueDate !== next.dueDate) {
        const format = state.settings.dateFormat;
        const oldValue = formatDate(current.dueDate, format);
        const newValue = formatDate(next.dueDate, format);
        events.push(
          makeEntry({
            action: "task_due",
            entityType: "task",
            entityId: current.id,
            entityName: name,
            field: "Срок исполнения",
            oldValue,
            newValue,
            summary: `${quote(name)} — срок изменён с ${quote(oldValue)} на ${quote(newValue)}`,
          }),
        );
      }
      const fields: Array<[string, string, string]> = [];
      if (current.title !== next.title) fields.push(["Название", current.title, next.title]);
      if (current.description !== next.description) {
        fields.push(["Описание", blank(current.description), blank(next.description)]);
      }
      if (current.assigneeId !== next.assigneeId) {
        fields.push(["Ответственный", employeeName(current.assigneeId), assignee?.name ?? "Не назначен"]);
      }
      if (current.priority !== next.priority) {
        fields.push(["Приоритет", priorityLabel(current.priority), priorityLabel(next.priority)]);
      }
      if (current.comment !== next.comment) {
        fields.push(["Комментарий", blank(current.comment), blank(next.comment)]);
      }
      for (const [field, oldValue, newValue] of fields) {
        events.push(
          makeEntry({
            action: "task_edit",
            entityType: "task",
            entityId: current.id,
            entityName: name,
            field,
            oldValue,
            newValue,
            summary: `${quote(name)} — изменено поле ${quote(field)}: ${quote(oldValue)} → ${quote(newValue)}`,
          }),
        );
      }
      if (events.length === 0) return { ok: true };
      apply({
        ...snapshot(get()),
        tasks: state.tasks.map((task) => (task.id === id ? next : task)),
        history: [...events.reverse(), ...state.history],
      });
      return { ok: true };
    },

    setTaskStatus: (id, status) => {
      const task = get().tasks.find((item) => item.id === id);
      if (!task || task.status === status) return;
      get().updateTask(id, {
        title: task.title,
        description: task.description,
        assigneeId: task.assigneeId,
        dueDate: task.dueDate,
        priority: task.priority,
        status,
        comment: task.comment,
      });
    },

    deleteTask: (id) => {
      const state = get();
      const task = state.tasks.find((item) => item.id === id);
      if (!task) {
        set({ dialog: { type: "none" } });
        return;
      }
      const entry = makeEntry({
        action: "task_delete",
        entityType: "task",
        entityId: task.id,
        entityName: task.title,
        field: null,
        oldValue: null,
        newValue: null,
        summary: `${quote(task.title)} — задача удалена`,
      });
      apply(
        {
          ...snapshot(state),
          tasks: state.tasks.filter((item) => item.id !== id),
          history: [entry, ...state.history],
        },
        { type: "none" },
      );
    },

    createEmployee: (input) => {
      const state = get();
      const errors = validateEmployee(input);
      if (errors) return { ok: false, errors };
      const employee: Employee = {
        id: `emp-${state.nextEmployeeNumber}`,
        name: input.name.trim(),
        position: input.position.trim(),
      };
      const entry = makeEntry({
        action: "employee_create",
        entityType: "employee",
        entityId: employee.id,
        entityName: employee.name,
        field: null,
        oldValue: null,
        newValue: null,
        summary: `${employee.name} — сотрудник добавлен`,
      });
      apply({
        ...snapshot(state),
        employees: [...state.employees, employee],
        history: [entry, ...state.history],
        nextEmployeeNumber: state.nextEmployeeNumber + 1,
      });
      return { ok: true, id: employee.id };
    },

    updateEmployee: (id, input) => {
      const state = get();
      const current = state.employees.find((employee) => employee.id === id);
      if (!current) return { ok: false, errors: { name: "Сотрудник не найден." } };
      const errors = validateEmployee(input);
      if (errors) return { ok: false, errors };
      const next: Employee = {
        ...current,
        name: input.name.trim(),
        position: input.position.trim(),
      };
      const events: HistoryEntry[] = [];
      if (current.name !== next.name) {
        events.push(
          makeEntry({
            action: "employee_edit",
            entityType: "employee",
            entityId: id,
            entityName: next.name,
            field: "Имя",
            oldValue: current.name,
            newValue: next.name,
            summary: `${next.name} — изменено поле «Имя»: ${quote(current.name)} → ${quote(next.name)}`,
          }),
        );
      }
      if (current.position !== next.position) {
        events.push(
          makeEntry({
            action: "employee_edit",
            entityType: "employee",
            entityId: id,
            entityName: next.name,
            field: "Должность",
            oldValue: current.position,
            newValue: next.position,
            summary: `${next.name} — изменено поле «Должность»: ${quote(current.position)} → ${quote(next.position)}`,
          }),
        );
      }
      if (events.length === 0) return { ok: true };
      apply({
        ...snapshot(state),
        employees: state.employees.map((employee) => (employee.id === id ? next : employee)),
        tasks: state.tasks.map((task) =>
          task.assigneeId === id ? { ...task, assigneeFallback: next.name } : task,
        ),
        history: [...events.reverse(), ...state.history],
      });
      return { ok: true };
    },

    deleteEmployee: (id) => {
      const state = get();
      const employee = state.employees.find((item) => item.id === id);
      if (!employee) return { ok: false, count: 0 };
      const count = state.tasks.filter((task) => task.assigneeId === id && task.status !== "done").length;
      if (count > 0) return { ok: false, count };
      const entry = makeEntry({
        action: "employee_delete",
        entityType: "employee",
        entityId: id,
        entityName: employee.name,
        field: null,
        oldValue: null,
        newValue: null,
        summary: `${employee.name} — сотрудник удалён`,
      });
      apply(
        {
          ...snapshot(state),
          employees: state.employees.filter((item) => item.id !== id),
          tasks: state.tasks.map((task) =>
            task.assigneeId === id ? { ...task, assigneeFallback: employee.name } : task,
          ),
          history: [entry, ...state.history],
        },
        { type: "none" },
      );
      return { ok: true };
    },

    updateSettings: (patch) => {
      const next: Settings = { ...get().settings, ...patch };
      const organizationName = next.organizationName.trim();
      const currentUserName = next.currentUserName.trim();
      if (!organizationName) return "Укажите название организации.";
      if (!currentUserName) return "Укажите имя пользователя.";
      if (next.dateFormat !== "dmy" && next.dateFormat !== "iso" && next.dateFormat !== "long") {
        return "Выберите формат даты.";
      }
      apply({
        ...snapshot(get()),
        settings: { organizationName, currentUserName, dateFormat: next.dateFormat },
      });
      return null;
    },

    restoreDemo: () => {
      apply(buildDemo(), { type: "none" });
    },

    resetAll: () => {
      const state = get();
      apply(
        {
          version: 1,
          initialized: true,
          employees: [],
          tasks: [],
          history: [],
          settings: state.settings,
          nextTaskNumber: 1001,
          nextEmployeeNumber: 1,
        },
        { type: "none" },
      );
    },
  };
});

function snapshot(state: Store): Persisted {
  return {
    version: 1,
    initialized: true,
    employees: state.employees,
    tasks: state.tasks,
    history: state.history,
    settings: state.settings,
    nextTaskNumber: state.nextTaskNumber,
    nextEmployeeNumber: state.nextEmployeeNumber,
  };
}

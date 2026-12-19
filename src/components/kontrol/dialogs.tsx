import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { clsx } from "clsx";
import { formatDate, formatDateTime, todayISO } from "@/lib/kontrol/dates";
import { taskCode } from "@/lib/kontrol/labels";
import { assigneeName, employeeWorkload } from "@/lib/kontrol/report";
import { useKontrol } from "@/lib/kontrol/store";
import type { Employee, EmployeeInput, FieldErrors, Priority, Status, Task, TaskInput } from "@/lib/kontrol/types";
import { PRIORITY_ORDER, STATUS_ORDER } from "@/lib/kontrol/types";
import { priorityLabel, statusLabel } from "@/lib/kontrol/labels";
import { Button, Modal, PriorityBadge, SelectField, StatusBadge, TextField } from "./ui";
import { TaskLine } from "./task-line";

const STATUS_ON: Record<Status, string> = {
  new: "bg-violet-soft text-violet-ink ring-2 ring-violet",
  progress: "bg-primary text-on-primary shadow-primary",
  review: "bg-soon-soft text-soon ring-2 ring-orange",
  done: "bg-done-soft text-done ring-2 ring-teal",
};

export function DialogHost() {
  const dialog = useKontrol((state) => state.dialog);
  if (dialog.type === "task-view") return <TaskView taskId={dialog.taskId} />;
  if (dialog.type === "task-form" && dialog.mode === "create") return <TaskForm mode="create" />;
  if (dialog.type === "task-form" && dialog.mode === "edit") return <TaskForm mode="edit" taskId={dialog.taskId} />;
  if (dialog.type === "employee-view") return <EmployeeView employeeId={dialog.employeeId} />;
  if (dialog.type === "employee-form" && dialog.mode === "create") return <EmployeeForm mode="create" />;
  if (dialog.type === "employee-form" && dialog.mode === "edit") {
    return <EmployeeForm mode="edit" employeeId={dialog.employeeId} />;
  }
  if (dialog.type === "confirm-delete-task") return <ConfirmDeleteTask taskId={dialog.taskId} />;
  if (dialog.type === "confirm-delete-employee") return <ConfirmDeleteEmployee employeeId={dialog.employeeId} />;
  if (dialog.type === "blocked-employee") {
    return <BlockedEmployee employeeId={dialog.employeeId} count={dialog.count} />;
  }
  if (dialog.type === "confirm-restore") return <ConfirmRestore />;
  if (dialog.type === "confirm-reset") return <ConfirmReset />;
  return null;
}

function TaskView({ taskId }: { taskId: string }) {
  const task = useKontrol((state) => state.tasks.find((item) => item.id === taskId));
  const employees = useKontrol((state) => state.employees);
  const dateFormat = useKontrol((state) => state.settings.dateFormat);
  const closeDialog = useKontrol((state) => state.closeDialog);
  const openDialog = useKontrol((state) => state.openDialog);
  const setTaskStatus = useKontrol((state) => state.setTaskStatus);
  const today = todayISO();

  useEffect(() => {
    if (!task) closeDialog();
  }, [task, closeDialog]);

  if (!task) return null;
  const assignee = employees.find((employee) => employee.id === task.assigneeId);

  return (
    <Modal title={task.title} description={`Карточка ${taskCode(task.number)}`} onClose={closeDialog}>
      <dl className="grid gap-3 rounded-xl bg-canvas p-3 sm:grid-cols-2">
        <Info label="ID" value={taskCode(task.number)} />
        <Info label="Ответственный" value={assigneeName(task, employees)} />
        <Info label="Дата создания" value={formatDateTime(task.createdAt, dateFormat)} />
        <Info label="Срок исполнения" value={formatDate(task.dueDate, dateFormat)} />
        <div>
          <dt className="text-xs text-muted">Приоритет</dt>
          <dd className="mt-1">
            <PriorityBadge priority={task.priority} />
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted">Статус</dt>
          <dd className="mt-1">
            <StatusBadge status={task.status} />
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs text-muted">Описание</dt>
          <dd className="mt-1 text-sm text-pretty whitespace-pre-wrap text-ink">{task.description || "—"}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-xs text-muted">Комментарий</dt>
          <dd className="mt-1 text-sm text-pretty whitespace-pre-wrap text-ink">{task.comment || "—"}</dd>
        </div>
      </dl>

      <div className="mt-4">
        <p className="mb-2 text-sm font-medium text-ink">Изменить статус</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {STATUS_ORDER.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setTaskStatus(task.id, status)}
              className={clsx(
                "h-11 rounded-lg px-2 text-sm font-semibold",
                task.status === status ? STATUS_ON[status] : "bg-canvas text-ink hover:bg-primary-soft",
              )}
            >
              {statusLabel(status)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={() => openDialog({ type: "task-form", mode: "edit", taskId: task.id })}>Редактировать</Button>
        {assignee ? (
          <Button variant="secondary" onClick={() => openDialog({ type: "employee-view", employeeId: assignee.id })}>
            Сотрудник
          </Button>
        ) : null}
        <Button variant="danger" onClick={() => openDialog({ type: "confirm-delete-task", taskId: task.id })}>
          Удалить
        </Button>
      </div>
      <p className="mt-3 text-xs text-muted">Сегодняшняя дата для контроля сроков: {formatDate(today, dateFormat)}.</p>
    </Modal>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 text-sm font-medium text-ink">{value}</dd>
    </div>
  );
}

function TaskForm({ mode, taskId }: { mode: "create" | "edit"; taskId?: string }) {
  const employees = useKontrol((state) => state.employees);
  const task = useKontrol((state) => state.tasks.find((item) => item.id === taskId));
  const closeDialog = useKontrol((state) => state.closeDialog);
  const openDialog = useKontrol((state) => state.openDialog);
  const createTask = useKontrol((state) => state.createTask);
  const updateTask = useKontrol((state) => state.updateTask);
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [assigneeId, setAssigneeId] = useState(task?.assigneeId ?? "");
  const [dueDate, setDueDate] = useState(task?.dueDate ?? todayISO());
  const [priority, setPriority] = useState<Priority>(task?.priority ?? "medium");
  const [status, setStatus] = useState<Status>(task?.status ?? "new");
  const [comment, setComment] = useState(task?.comment ?? "");
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (mode === "edit" && taskId && !task) closeDialog();
  }, [mode, taskId, task, closeDialog]);

  const submit = () => {
    const input: TaskInput = { title, description, assigneeId, dueDate, priority, status, comment };
    if (mode === "create") {
      const result = createTask(input);
      if (!result.ok) {
        setErrors(result.errors);
        return;
      }
      openDialog({ type: "task-view", taskId: result.id });
      return;
    }
    if (!task) return;
    const result = updateTask(task.id, input);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    openDialog({ type: "task-view", taskId: task.id });
  };

  return (
    <Modal
      title={mode === "create" ? "Новая задача" : "Редактирование задачи"}
      description="Название, ответственный и срок исполнения обязательны."
      onClose={closeDialog}
    >
      {employees.length === 0 ? (
        <div>
          <p className="text-sm text-pretty text-ink">
            Сначала добавьте сотрудника: задачу нельзя создать без ответственного.
          </p>
          <div className="mt-4">
            <Button onClick={() => openDialog({ type: "employee-form", mode: "create" })}>Добавить сотрудника</Button>
          </div>
        </div>
      ) : (
        <form
          className="grid gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          <TextField label="Название" value={title} onChange={setTitle} error={errors.title} required />
          <TextField label="Описание" value={description} onChange={setDescription} multiline />
          <SelectField
            label="Ответственный"
            value={assigneeId}
            onChange={setAssigneeId}
            error={errors.assigneeId}
            required
          >
            <option value="">Выберите сотрудника</option>
            {employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.name}
              </option>
            ))}
          </SelectField>
          <TextField
            label="Срок исполнения"
            type="date"
            value={dueDate}
            onChange={setDueDate}
            error={errors.dueDate}
            required
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <SelectField label="Приоритет" value={priority} onChange={(value) => setPriority(value as Priority)}>
              {PRIORITY_ORDER.map((item) => (
                <option key={item} value={item}>
                  {priorityLabel(item)}
                </option>
              ))}
            </SelectField>
            <SelectField label="Статус" value={status} onChange={(value) => setStatus(value as Status)}>
              {STATUS_ORDER.map((item) => (
                <option key={item} value={item}>
                  {statusLabel(item)}
                </option>
              ))}
            </SelectField>
          </div>
          <TextField label="Комментарий" value={comment} onChange={setComment} multiline />
          {mode === "edit" && task ? (
            <p className="text-sm text-muted">
              Создана: {formatDateTime(task.createdAt, useKontrol.getState().settings.dateFormat)}. Дата создания не
              меняется.
            </p>
          ) : null}
          <div className="flex flex-wrap gap-2 pt-1">
            <Button type="submit">{mode === "create" ? "Создать задачу" : "Сохранить"}</Button>
            <Button variant="secondary" onClick={closeDialog}>
              Отмена
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}

function EmployeeView({ employeeId }: { employeeId: string }) {
  const employee = useKontrol((state) => state.employees.find((item) => item.id === employeeId));
  const tasks = useKontrol((state) => state.tasks);
  const employees = useKontrol((state) => state.employees);
  const dateFormat = useKontrol((state) => state.settings.dateFormat);
  const closeDialog = useKontrol((state) => state.closeDialog);
  const openDialog = useKontrol((state) => state.openDialog);
  const today = todayISO();

  useEffect(() => {
    if (!employee) closeDialog();
  }, [employee, closeDialog]);

  if (!employee) return null;
  const stats = employeeWorkload(tasks, employee.id, today);
  const own = tasks.filter((task) => task.assigneeId === employee.id);

  return (
    <Modal title={employee.name} description={employee.position} onClose={closeDialog}>
      <dl className="grid grid-cols-2 gap-3 rounded-xl bg-canvas p-3">
        <Info label="Всего задач" value={String(stats.total)} />
        <Info label="Выполнено" value={String(stats.done)} />
        <Info label="В работе" value={String(stats.active)} />
        <Info label="Просрочено" value={String(stats.overdue)} />
      </dl>
      <div className="mt-4">
        <p className="text-sm font-medium text-ink">Назначенные задачи</p>
        {own.length === 0 ? (
          <p className="mt-2 text-sm text-muted">Задач нет.</p>
        ) : (
          <ul className="mt-1 divide-y divide-line">
            {own.map((task) => (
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
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={() => openDialog({ type: "employee-form", mode: "edit", employeeId: employee.id })}>
          Редактировать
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
    </Modal>
  );
}

function EmployeeForm({ mode, employeeId }: { mode: "create" | "edit"; employeeId?: string }) {
  const employee = useKontrol((state) => state.employees.find((item) => item.id === employeeId));
  const closeDialog = useKontrol((state) => state.closeDialog);
  const openDialog = useKontrol((state) => state.openDialog);
  const createEmployee = useKontrol((state) => state.createEmployee);
  const updateEmployee = useKontrol((state) => state.updateEmployee);
  const [name, setName] = useState(employee?.name ?? "");
  const [position, setPosition] = useState(employee?.position ?? "");
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (mode === "edit" && employeeId && !employee) closeDialog();
  }, [mode, employeeId, employee, closeDialog]);

  const submit = () => {
    const input: EmployeeInput = { name, position };
    if (mode === "create") {
      const result = createEmployee(input);
      if (!result.ok) {
        setErrors(result.errors);
        return;
      }
      openDialog({ type: "employee-view", employeeId: result.id });
      return;
    }
    if (!employee) return;
    const result = updateEmployee(employee.id, input);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    openDialog({ type: "employee-view", employeeId: employee.id });
  };

  return (
    <Modal
      title={mode === "create" ? "Новый сотрудник" : "Редактирование сотрудника"}
      description="Имя и должность обязательны."
      onClose={closeDialog}
    >
      <form
        className="grid gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <TextField label="Имя" value={name} onChange={setName} error={errors.name} required />
        <TextField label="Должность" value={position} onChange={setPosition} error={errors.position} required />
        <div className="flex flex-wrap gap-2 pt-1">
          <Button type="submit">{mode === "create" ? "Добавить" : "Сохранить"}</Button>
          <Button variant="secondary" onClick={closeDialog}>
            Отмена
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function ConfirmDeleteTask({ taskId }: { taskId: string }) {
  const task = useKontrol((state) => state.tasks.find((item) => item.id === taskId));
  const closeDialog = useKontrol((state) => state.closeDialog);
  const deleteTask = useKontrol((state) => state.deleteTask);
  const openDialog = useKontrol((state) => state.openDialog);
  if (!task) return null;
  return (
    <Modal title="Удалить задачу?" description={`«${task.title}» будет удалена. Запись останется в истории изменений.`} onClose={closeDialog} tone="danger">
      <div className="flex flex-wrap gap-2">
        <Button variant="danger" onClick={() => deleteTask(task.id)}>
          Удалить
        </Button>
        <Button variant="secondary" onClick={() => openDialog({ type: "task-view", taskId: task.id })}>
          Отмена
        </Button>
      </div>
    </Modal>
  );
}

function ConfirmDeleteEmployee({ employeeId }: { employeeId: string }) {
  const employee = useKontrol((state) => state.employees.find((item) => item.id === employeeId));
  const closeDialog = useKontrol((state) => state.closeDialog);
  const deleteEmployee = useKontrol((state) => state.deleteEmployee);
  const openDialog = useKontrol((state) => state.openDialog);
  if (!employee) return null;
  return (
    <Modal
      title="Удалить сотрудника?"
      description={`${employee.name} будет удалён из справочника. Незавершённых задач нет. Выполненные задачи сохранятся, имя останется в истории.`}
      onClose={closeDialog}
      tone="danger"
    >
      <div className="flex flex-wrap gap-2">
        <Button
          variant="danger"
          onClick={() => {
            const result = deleteEmployee(employee.id);
            if (!result.ok) {
              openDialog({ type: "blocked-employee", employeeId: employee.id, count: result.count });
            }
          }}
        >
          Удалить
        </Button>
        <Button variant="secondary" onClick={() => openDialog({ type: "employee-view", employeeId: employee.id })}>
          Отмена
        </Button>
      </div>
    </Modal>
  );
}

function BlockedEmployee({ employeeId, count }: { employeeId: string; count: number }) {
  const employee = useKontrol((state) => state.employees.find((item) => item.id === employeeId));
  const closeDialog = useKontrol((state) => state.closeDialog);
  const navigate = useNavigate();
  return (
    <Modal
      title="Нельзя удалить сотрудника"
      description={
        employee
          ? `За ${employee.name} закреплены незавершённые задачи (${count}). Сначала переназначьте их другим сотрудникам.`
          : "За сотрудником закреплены незавершённые задачи. Сначала переназначьте их."
      }
      onClose={closeDialog}
    >
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() => {
            closeDialog();
            void navigate({
              to: "/tasks",
              search: { q: "", status: "", assignee: employeeId, priority: "", due: "" },
            });
          }}
        >
          К задачам сотрудника
        </Button>
        <Button variant="secondary" onClick={closeDialog}>
          Закрыть
        </Button>
      </div>
    </Modal>
  );
}

function ConfirmRestore() {
  const closeDialog = useKontrol((state) => state.closeDialog);
  const restoreDemo = useKontrol((state) => state.restoreDemo);
  return (
    <Modal
      title="Восстановить демонстрационные данные?"
      description="Текущие задачи, сотрудники, история и настройки организации будут заменены исходным тестовым набором."
      onClose={closeDialog}
    >
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => restoreDemo()}>Восстановить</Button>
        <Button variant="secondary" onClick={closeDialog}>
          Отмена
        </Button>
      </div>
    </Modal>
  );
}

function ConfirmReset() {
  const closeDialog = useKontrol((state) => state.closeDialog);
  const resetAll = useKontrol((state) => state.resetAll);
  return (
    <Modal
      title="Сбросить все данные?"
      description="Задачи, сотрудники и история будут удалены. Настройки организации сохранятся. Демонстрационный набор сам не вернётся — для этого есть отдельная кнопка."
      onClose={closeDialog}
      tone="danger"
    >
      <div className="flex flex-wrap gap-2">
        <Button variant="danger" onClick={() => resetAll()}>
          Сбросить данные
        </Button>
        <Button variant="secondary" onClick={closeDialog}>
          Отмена
        </Button>
      </div>
    </Modal>
  );
}

export function openEmployeeCard(employee: Employee) {
  useKontrol.getState().openDialog({ type: "employee-view", employeeId: employee.id });
}

export function openTaskCard(task: Task) {
  useKontrol.getState().openDialog({ type: "task-view", taskId: task.id });
}

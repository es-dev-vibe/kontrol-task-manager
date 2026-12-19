import { clsx } from "clsx";
import { dueGroup, formatDate, isOverdue } from "@/lib/kontrol/dates";
import { taskCode } from "@/lib/kontrol/labels";
import { assigneeName } from "@/lib/kontrol/report";
import type { DateFormatId, Employee, Status, Task } from "@/lib/kontrol/types";
import { PriorityBadge, StatusBadge } from "./ui";

export function dueTextClass(dueDate: string, status: Status | string, today: string) {
  if (isOverdue(dueDate, status, today)) return "font-semibold text-late";
  const group = dueGroup(dueDate, status, today);
  if (group === "today") return "font-semibold text-soon";
  if (group === "soon") return "font-semibold text-primary";
  return "text-muted";
}

export function TaskLine({
  task,
  employees,
  today,
  dateFormat,
  onOpen,
}: {
  task: Task;
  employees: Employee[];
  today: string;
  dateFormat: DateFormatId;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex w-full flex-col gap-2 rounded-lg px-2 py-3 text-left transition-colors hover:bg-canvas sm:flex-row sm:items-center sm:justify-between"
    >
      <span className="min-w-0">
        <span className="block text-xs font-semibold tracking-wide text-muted">{taskCode(task.number)}</span>
        <span className="mt-0.5 block break-words font-semibold text-ink">{task.title}</span>
        <span className="mt-0.5 block truncate text-sm text-muted">{assigneeName(task, employees)}</span>
      </span>
      <span className="flex shrink-0 flex-wrap items-center gap-2">
        <span className={clsx("text-sm tabular-nums", dueTextClass(task.dueDate, task.status, today))}>
          {formatDate(task.dueDate, dateFormat)}
        </span>
        <PriorityBadge priority={task.priority} />
        <StatusBadge status={task.status} />
      </span>
    </button>
  );
}

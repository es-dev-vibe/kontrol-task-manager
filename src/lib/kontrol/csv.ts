import { formatDate, formatDateTime, localDateOfInstant } from "./dates.ts";
import { priorityLabel, statusLabel, taskCode } from "./labels.ts";
import { assigneeName } from "./report.ts";
import type { DateFormatId, Employee, Task } from "./types.ts";

function cell(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

export function buildCsv(tasks: Task[], employees: Employee[], format: DateFormatId): string {
  const header = [
    "ID",
    "Название",
    "Описание",
    "Ответственный",
    "Дата создания",
    "Срок исполнения",
    "Приоритет",
    "Статус",
    "Комментарий",
  ];
  const rows = tasks.map((task) => [
    taskCode(task.number),
    task.title,
    task.description,
    assigneeName(task, employees),
    formatDateTime(task.createdAt, format),
    formatDate(task.dueDate, format),
    priorityLabel(task.priority),
    statusLabel(task.status),
    task.comment,
  ]);
  const body = [header, ...rows].map((row) => row.map(cell).join(";")).join("\r\n");
  return `\uFEFF${body}`;
}

export function csvFilename(today: string): string {
  const stamp = localDateOfInstant(`${today}T12:00:00`) || today;
  return `kontrol-zadachi-${stamp}.csv`;
}

export function downloadCsv(filename: string, content: string): void {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

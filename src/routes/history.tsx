import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { clsx } from "clsx";
import { formatDateTime, todayISO } from "@/lib/kontrol/dates";
import { historyActionLabel } from "@/lib/kontrol/labels";
import { filterHistory, historyFiltersActive } from "@/lib/kontrol/report";
import { useKontrol } from "@/lib/kontrol/store";
import { HISTORY_ACTIONS } from "@/lib/kontrol/types";
import type { HistoryAction, PeriodPreset } from "@/lib/kontrol/types";
import { AppShell } from "@/components/kontrol/shell";
import { Button, EmptyState, FilterNote, FilterSelect } from "@/components/kontrol/ui";

export const Route = createFileRoute("/history")({ component: HistoryPage });

function HistoryPage() {
  const history = useKontrol((state) => state.history);
  const tasks = useKontrol((state) => state.tasks);
  const employees = useKontrol((state) => state.employees);
  const dateFormat = useKontrol((state) => state.settings.dateFormat);
  const openDialog = useKontrol((state) => state.openDialog);
  const today = todayISO();
  const [query, setQuery] = useState("");
  const [action, setAction] = useState("");
  const [preset, setPreset] = useState<"all" | PeriodPreset>("all");
  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(today);

  const filters = { q: query, action, preset, from, to };
  const active = historyFiltersActive(filters);
  const result = filterHistory(history, filters, today);

  const note = result.invalidPeriod
    ? "Укажите корректный период"
    : !active
      ? "Фильтры не применены"
      : result.rows.length
        ? `Найдены записи: ${result.rows.length}`
        : "Ничего не найдено";

  return (
    <AppShell
      title="История изменений"
      subtitle="Журнал сохраняется отдельно от карточек: удаление задачи или сотрудника не стирает запись."
    >
      <div className="rounded-xl bg-surface p-4 shadow-card">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className="mb-1.5 block text-sm font-medium">Поиск</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Название задачи, сотрудник или значение"
              className="h-11 w-full rounded-lg border border-line bg-canvas px-3 text-sm"
            />
          </label>
          <label>
            <span className="mb-1.5 block text-sm font-medium">Тип действия</span>
            <FilterSelect value={action} onChange={(event) => setAction(event.target.value)} aria-label="Фильтр по типу действия">
              <option value="">Все действия</option>
              {HISTORY_ACTIONS.map((item) => (
                <option key={item} value={item}>
                  {historyActionLabel(item)}
                </option>
              ))}
            </FilterSelect>
          </label>
          <label>
            <span className="mb-1.5 block text-sm font-medium">Период</span>
            <FilterSelect
              value={preset}
              onChange={(event) => setPreset(event.target.value as "all" | PeriodPreset)}
              aria-label="Фильтр по периоду"
            >
              <option value="all">Всё время</option>
              <option value="week">Текущая неделя</option>
              <option value="month">Текущий месяц</option>
              <option value="30">Последние 30 дней</option>
              <option value="custom">Произвольный период</option>
            </FilterSelect>
          </label>
          {preset === "custom" ? (
            <>
              <label>
                <span className="mb-1.5 block text-sm font-medium">Начало</span>
                <input
                  type="date"
                  value={from}
                  onChange={(event) => setFrom(event.target.value)}
                  className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
                />
              </label>
              <label>
                <span className="mb-1.5 block text-sm font-medium">Конец</span>
                <input
                  type="date"
                  value={to}
                  onChange={(event) => setTo(event.target.value)}
                  className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
                />
              </label>
            </>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <FilterNote>{note}</FilterNote>
        <Button
          variant="secondary"
          disabled={!active}
          onClick={() => {
            setQuery("");
            setAction("");
            setPreset("all");
          }}
        >
          Сбросить фильтры
        </Button>
      </div>

      {result.invalidPeriod ? (
        <div className="mt-4">
          <EmptyState title="Период указан неверно" text="Проверьте даты произвольного периода." />
        </div>
      ) : result.rows.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            title={active ? "Ничего не найдено" : "История пуста"}
            text={
              active
                ? "Нет записей по выбранным условиям."
                : "Записи появятся, когда вы создадите или измените задачу или сотрудника."
            }
          />
        </div>
      ) : (
        <ul className="mt-4 grid gap-3">
          {result.rows.map((entry) => {
            const task = entry.entityType === "task" ? tasks.find((item) => item.id === entry.entityId) : undefined;
            const employee =
              entry.entityType === "employee" ? employees.find((item) => item.id === entry.entityId) : undefined;
            return (
              <li key={entry.id} className={clsx("rounded-xl border-l-4 bg-surface p-4 shadow-card", actionEdge(entry.action))}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className={clsx("rounded-full px-2.5 py-1 text-xs font-semibold", actionPill(entry.action))}>
                    {historyActionLabel(entry.action)}
                  </p>
                  <p className="text-xs font-medium tabular-nums text-muted">{formatDateTime(entry.at, dateFormat)}</p>
                </div>
                <p className="mt-2 text-sm font-medium text-pretty text-ink">{entry.summary}</p>
                {entry.field ? (
                  <p className="mt-1 text-sm text-muted">
                    {entry.field}: {entry.oldValue ?? "—"} → {entry.newValue ?? "—"}
                  </p>
                ) : null}
                <p className="mt-2 text-xs text-muted">
                  {task ? (
                    <button
                      type="button"
                      className="font-semibold text-primary"
                      onClick={() => openDialog({ type: "task-view", taskId: task.id })}
                    >
                      Открыть задачу
                    </button>
                  ) : employee ? (
                    <button
                      type="button"
                      className="font-semibold text-primary"
                      onClick={() => openDialog({ type: "employee-view", employeeId: employee.id })}
                    >
                      Открыть сотрудника
                    </button>
                  ) : (
                    "Объект удалён, название сохранено в записи"
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </AppShell>
  );
}

function actionEdge(action: string) {
  if (action.endsWith("_delete")) return "border-l-coral";
  if (action === "task_status") return "border-l-teal";
  if (action === "task_due") return "border-l-orange";
  if (action.endsWith("_create")) return "border-l-primary";
  return "border-l-violet";
}

function actionPill(action: HistoryAction | string) {
  if (action.endsWith("_delete")) return "bg-late-soft text-late";
  if (action === "task_status") return "bg-done-soft text-done";
  if (action === "task_due") return "bg-soon-soft text-soon";
  if (action.endsWith("_create")) return "bg-primary-soft text-primary";
  return "bg-violet-soft text-violet-ink";
}

import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AlarmClock, CircleCheck, CircleDashed, FilePlus2, Percent } from "lucide-react";
import { buildCsv, csvFilename, downloadCsv } from "@/lib/kontrol/csv";
import { formatDate, todayISO } from "@/lib/kontrol/dates";
import { buildReport } from "@/lib/kontrol/report";
import { useKontrol } from "@/lib/kontrol/store";
import type { PeriodPreset } from "@/lib/kontrol/types";
import { AppShell } from "@/components/kontrol/shell";
import { ChartBox } from "@/components/kontrol/chart-box";
import { Button, EmptyState, StatCard } from "@/components/kontrol/ui";

export const Route = createFileRoute("/reports")({ component: ReportsPage });

const PRESETS: Array<{ id: PeriodPreset; label: string }> = [
  { id: "week", label: "Текущая неделя" },
  { id: "month", label: "Текущий месяц" },
  { id: "30", label: "Последние 30 дней" },
  { id: "custom", label: "Произвольный период" },
];

function ReportsPage() {
  const tasks = useKontrol((state) => state.tasks);
  const employees = useKontrol((state) => state.employees);
  const dateFormat = useKontrol((state) => state.settings.dateFormat);
  const today = todayISO();
  const [preset, setPreset] = useState<PeriodPreset>("week");
  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(today);
  const [notice, setNotice] = useState("");

  const report = buildReport(tasks, employees, preset, from, to, today);
  const maxLoad = report.load.reduce((max, row) => Math.max(max, row.count), 0);

  const exportCsv = () => {
    if (!report.range) return;
    downloadCsv(csvFilename(today), buildCsv(report.exportTasks, employees, dateFormat));
    setNotice(
      report.exportTasks.length === 0
        ? "Файл CSV сохранён. За период нет задач — в файле только строка заголовков."
        : `Файл CSV сохранён. Задач в файле: ${report.exportTasks.length}.`,
    );
  };

  return (
    <AppShell
      title="Отчёты"
      subtitle="Показатели считаются по задачам приложения. Созданные — по дате создания, выполненные — по дате перевода в статус «Выполнена»."
      actions={
        <Button onClick={exportCsv} disabled={!report.range}>
          Экспорт CSV
        </Button>
      }
    >
      <div className="inline-flex max-w-full flex-wrap gap-1 rounded-xl bg-surface p-1 shadow-card">
        {PRESETS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setPreset(item.id);
              setNotice("");
            }}
            className={
              preset === item.id
                ? "h-11 rounded-lg bg-primary px-3 text-sm font-semibold text-on-primary shadow-primary"
                : "h-11 rounded-lg px-3 text-sm font-medium text-ink hover:bg-primary-soft"
            }
          >
            {item.label}
          </button>
        ))}
      </div>

      {preset === "custom" ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label>
            <span className="mb-1 block text-sm font-medium">Начало</span>
            <input
              type="date"
              value={from}
              onChange={(event) => setFrom(event.target.value)}
              className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
            />
          </label>
          <label>
            <span className="mb-1 block text-sm font-medium">Конец</span>
            <input
              type="date"
              value={to}
              onChange={(event) => setTo(event.target.value)}
              className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
            />
          </label>
        </div>
      ) : null}

      {!report.range ? (
        <div className="mt-4">
          <EmptyState title="Период указан неверно" text="Укажите корректные даты: начало периода не позже конца." />
        </div>
      ) : report.empty ? (
        <div className="mt-4">
          <EmptyState
            title="За выбранный период нет задач"
            text={`С ${formatDate(report.range.from, dateFormat)} по ${formatDate(report.range.to, dateFormat)} нет ни созданных, ни выполненных задач. Цифры не подставляются.`}
          />
        </div>
      ) : (
        <>
          <p className="mt-4 text-sm text-muted">
            Период: {formatDate(report.range.from, dateFormat)} — {formatDate(report.range.to, dateFormat)}. В выгрузку
            попадают задачи, созданные или выполненные в этом периоде.
          </p>
          <section className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            <StatCard label="Создано" value={report.created.length} icon={FilePlus2} tone="primary" />
            <StatCard label="Выполнено" value={report.completed.length} icon={CircleCheck} tone="teal" />
            <StatCard label="Незавершено" value={report.unfinished} icon={CircleDashed} tone="violet" />
            <StatCard
              label="Процент выполнения"
              value={report.percent === null ? "—" : `${report.percent}%`}
              icon={Percent}
              tone="calm"
            />
            <StatCard
              label="Просрочено"
              value={report.overdue}
              icon={AlarmClock}
              tone={report.overdue ? "coral" : "calm"}
            />
          </section>
          <p className="mt-3 text-xs text-muted">
            Незавершённые, процент и просрочка считаются среди задач, созданных в периоде. Процент — доля уже
            выполненных среди них.
          </p>

          {report.created.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                title="Нет задач, созданных в периоде"
                text="Диаграммы распределения и нагрузка строятся по созданным задачам. Выполненные в периоде показаны в карточке выше."
              />
            </div>
          ) : (
            <>
              <section className="mt-4 grid gap-4 lg:grid-cols-2">
                <ChartBox title="Распределение по статусам" data={report.byStatus} />
                <ChartBox title="Распределение по приоритетам" data={report.byPriority} />
              </section>
              <section className="mt-4 rounded-xl bg-surface p-4 shadow-card md:p-5">
                <h2 className="text-base font-semibold tracking-tight">Нагрузка по ответственным</h2>
                <ul className="mt-4 grid gap-4">
                  {report.load.map((row) => (
                    <li key={row.id}>
                      <div className="flex items-center justify-between gap-3 text-sm">
                        <span className="min-w-0 truncate font-medium">{row.name}</span>
                        <span className="font-semibold tabular-nums text-ink">{row.count}</span>
                      </div>
                      <div className="meter-track mt-2">
                        <div
                          className="meter-fill"
                          style={{ width: `${maxLoad ? Math.round((row.count / maxLoad) * 100) : 0}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          )}
        </>
      )}
      {notice ? (
        <p className="mt-4 rounded-xl bg-done-soft px-4 py-3 text-sm font-medium text-done" role="status">
          {notice}
        </p>
      ) : null}
    </AppShell>
  );
}

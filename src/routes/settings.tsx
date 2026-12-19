import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { clsx } from "clsx";
import { formatDate, todayISO } from "@/lib/kontrol/dates";
import { useKontrol } from "@/lib/kontrol/store";
import type { DateFormatId } from "@/lib/kontrol/types";
import { AppShell } from "@/components/kontrol/shell";
import { Button } from "@/components/kontrol/ui";

export const Route = createFileRoute("/settings")({ component: SettingsPage });

const FORMATS: Array<{ id: DateFormatId; label: string }> = [
  { id: "dmy", label: "ДД.ММ.ГГГГ" },
  { id: "iso", label: "ГГГГ-ММ-ДД" },
  { id: "long", label: "Д месяц ГГГГ" },
];

function SettingsPage() {
  const settings = useKontrol((state) => state.settings);
  const tasks = useKontrol((state) => state.tasks);
  const employees = useKontrol((state) => state.employees);
  const history = useKontrol((state) => state.history);
  const updateSettings = useKontrol((state) => state.updateSettings);
  const openDialog = useKontrol((state) => state.openDialog);
  const [organizationName, setOrganizationName] = useState(settings.organizationName);
  const [currentUserName, setCurrentUserName] = useState(settings.currentUserName);
  const [dateFormat, setDateFormat] = useState<DateFormatId>(settings.dateFormat);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const today = todayISO();

  useEffect(() => {
    setOrganizationName(settings.organizationName);
    setCurrentUserName(settings.currentUserName);
    setDateFormat(settings.dateFormat);
  }, [settings]);

  return (
    <AppShell
      title="Настройки"
      subtitle="Название организации, формат даты и управление демонстрационными данными."
    >
      <form
        className="max-w-xl rounded-xl bg-surface p-5 shadow-card"
        onSubmit={(event) => {
          event.preventDefault();
          const result = updateSettings({ organizationName, currentUserName, dateFormat });
          if (result) {
            setError(result);
            setMessage("");
            return;
          }
          setError("");
          setMessage("Настройки сохранены.");
        }}
      >
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Название организации</span>
          <input
            value={organizationName}
            onChange={(event) => setOrganizationName(event.target.value)}
            className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
          />
        </label>
        <label className="mt-3 block">
          <span className="mb-1.5 block text-sm font-medium">Имя текущего пользователя</span>
          <input
            value={currentUserName}
            onChange={(event) => setCurrentUserName(event.target.value)}
            className="h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
          />
        </label>
        <fieldset className="mt-4">
          <legend className="text-sm font-medium">Формат даты</legend>
          <div className="mt-2 grid gap-2">
            {FORMATS.map((item) => (
              <label
                key={item.id}
                className={clsx(
                  "flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2",
                  dateFormat === item.id ? "border-primary bg-primary-soft" : "border-line hover:bg-canvas",
                )}
              >
                <input
                  type="radio"
                  name="date-format"
                  value={item.id}
                  checked={dateFormat === item.id}
                  onChange={() => setDateFormat(item.id)}
                />
                <span className="text-sm">
                  {item.label}
                  <span className="text-muted"> · {formatDate(today, item.id)}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        {error ? <p className="mt-3 text-sm text-late">{error}</p> : null}
        {message ? (
          <p className="mt-3 text-sm text-done" role="status">
            {message}
          </p>
        ) : null}
        <div className="mt-4">
          <Button type="submit">Сохранить настройки</Button>
        </div>
        <p className="mt-3 text-sm text-pretty text-muted">
          Данные хранятся в этом браузере и не отправляются на сервер. Сейчас в системе: задач {tasks.length},
          сотрудников {employees.length}, записей истории {history.length}.
        </p>
      </form>

      <section className="mt-4 max-w-xl rounded-xl bg-surface p-5 shadow-card">
        <h2 className="text-base font-semibold tracking-tight">Демонстрационные данные</h2>
        <p className="mt-1 text-sm text-pretty text-muted">
          Восстановление возвращает исходный тестовый набор. Сброс очищает задачи, сотрудников и историю и не
          запускается без подтверждения.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => openDialog({ type: "confirm-restore" })}>
            Восстановить демонстрационные данные
          </Button>
          <Button variant="danger" onClick={() => openDialog({ type: "confirm-reset" })}>
            Сбросить все данные
          </Button>
        </div>
      </section>
    </AppShell>
  );
}

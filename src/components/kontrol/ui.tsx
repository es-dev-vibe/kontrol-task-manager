import { useId, type ButtonHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Inbox, TriangleAlert, X, type LucideIcon } from "lucide-react";
import { clsx } from "clsx";
import { priorityLabel, statusLabel } from "@/lib/kontrol/labels";
import type { Priority, Status } from "@/lib/kontrol/types";

const fieldClass =
  "h-11 w-full min-w-0 rounded-lg border border-line bg-surface px-3 text-sm text-ink transition-colors hover:border-primary/35";

const STAT_TONE = {
  primary: { chip: "bg-primary-soft text-primary", bar: "bg-primary", value: "text-primary" },
  teal: { chip: "bg-done-soft text-done", bar: "bg-teal", value: "text-done" },
  violet: { chip: "bg-violet-soft text-violet-ink", bar: "bg-violet", value: "text-violet-ink" },
  orange: { chip: "bg-soon-soft text-soon", bar: "bg-orange", value: "text-soon" },
  coral: { chip: "bg-late-soft text-late", bar: "bg-coral", value: "text-late" },
  calm: { chip: "bg-calm-soft text-calm", bar: "bg-calm", value: "text-ink" },
} as const;

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
}) {
  return (
    <button
      type={type}
      className={clsx(
        "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-primary text-on-primary shadow-primary hover:bg-primary/90",
        variant === "secondary" && "border border-line bg-surface text-ink hover:border-primary/40 hover:bg-primary-soft",
        variant === "ghost" && "bg-transparent text-ink hover:bg-primary-soft",
        variant === "danger" && "bg-late text-on-primary hover:bg-late/90",
        className,
      )}
      {...props}
    />
  );
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "primary",
  progress,
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: LucideIcon;
  tone?: keyof typeof STAT_TONE;
  progress?: number;
}) {
  const palette = STAT_TONE[tone];
  const width = typeof progress === "number" ? Math.max(0, Math.min(100, progress)) : null;
  return (
    <article className="relative overflow-hidden rounded-xl bg-surface p-4 shadow-card">
      <span className={clsx("absolute inset-y-3 left-0 w-1 rounded-r-full", palette.bar)} aria-hidden="true" />
      <div className="flex items-start justify-between gap-3 pl-2">
        <p className="text-sm font-medium text-muted">{label}</p>
        {Icon ? (
          <span className={clsx("grid size-9 shrink-0 place-items-center rounded-lg", palette.chip)}>
            <Icon className="size-4" aria-hidden="true" />
          </span>
        ) : null}
      </div>
      <p className={clsx("mt-3 pl-2 text-3xl font-bold tracking-tight tabular-nums", palette.value)}>{value}</p>
      {hint ? <p className="mt-1 pl-2 text-xs text-muted">{hint}</p> : null}
      {width !== null ? (
        <div className="mt-3 ml-2 h-1.5 overflow-hidden rounded-full bg-canvas" aria-hidden="true">
          <div className={clsx("h-full rounded-full", palette.bar)} style={{ width: `${width}%` }} />
        </div>
      ) : null}
    </article>
  );
}

export function TextField({
  label,
  value,
  onChange,
  error,
  type = "text",
  required,
  multiline,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
  multiline?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required ? " *" : ""}
      </label>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          rows={4}
          className="min-h-28 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink transition-colors hover:border-primary/35"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={fieldClass}
        />
      )}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-late">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  error,
  required,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required ? " *" : ""}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass}
      >
        {children}
      </select>
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-late">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function FilterSelect(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={clsx(fieldClass, props.className)} />;
}

export function Modal({
  title,
  description,
  onClose,
  children,
  tone = "default",
}: {
  title: string;
  description?: string;
  onClose: () => void;
  children: ReactNode;
  tone?: "default" | "danger";
}) {
  return (
    <Dialog.Root open onOpenChange={(open) => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-navy/55 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:items-center"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <div className="my-auto w-full max-w-lg rounded-2xl bg-surface p-5 shadow-pop sm:p-6">
            <div className="flex items-start gap-3">
              {tone === "danger" ? (
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-late-soft text-late" aria-hidden="true">
                  <TriangleAlert className="size-5" />
                </span>
              ) : null}
              <div className="min-w-0 flex-1">
                <Dialog.Title className="text-lg font-semibold tracking-tight text-ink">{title}</Dialog.Title>
                {description ? (
                  <Dialog.Description className="mt-1 text-sm text-pretty text-muted">{description}</Dialog.Description>
                ) : (
                  <Dialog.Description className="sr-only">{title}</Dialog.Description>
                )}
              </div>
              <Dialog.Close
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-canvas hover:text-ink"
                aria-label="Закрыть"
              >
                <X className="size-5" aria-hidden="true" />
              </Dialog.Close>
            </div>
            <div className="mt-5">{children}</div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl bg-surface px-5 py-12 text-center shadow-card">
      <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary" aria-hidden="true">
        <Inbox className="size-6" />
      </span>
      <p className="mt-3 font-semibold text-ink">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm text-pretty text-muted">{text}</p>
    </div>
  );
}

function Pill({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span className={clsx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", className)}>
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  const tone = {
    new: "bg-violet-soft text-violet-ink",
    progress: "bg-primary-soft text-primary",
    review: "bg-soon-soft text-soon",
    done: "bg-done-soft text-done",
  }[status];
  return <Pill className={tone}>{statusLabel(status)}</Pill>;
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  const tone = {
    low: "bg-calm-soft text-calm",
    medium: "bg-soon-soft text-soon",
    high: "bg-late-soft text-late",
  }[priority];
  return <Pill className={tone}>{priorityLabel(priority)}</Pill>;
}

export function FilterNote({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex min-h-8 items-center rounded-full bg-surface px-3 text-sm font-medium text-muted shadow-card" role="status">
      {children}
    </p>
  );
}

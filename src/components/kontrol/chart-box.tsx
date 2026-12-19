import { useEffect, useState, type ComponentType } from "react";

type Row = { name: string; value: number; fill: string };

export function ChartBox({ title, data }: { title: string; data: Row[] }) {
  const [Chart, setChart] = useState<ComponentType<{ data: Row[] }> | null>(null);

  useEffect(() => {
    let live = true;
    void import("./distribution-chart")
      .then((mod) => {
        if (live) setChart(() => mod.DistributionChart);
      })
      .catch(() => {
        if (live) setChart(null);
      });
    return () => {
      live = false;
    };
  }, []);

  const hasValues = data.some((item) => item.value > 0);
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <section className="rounded-xl bg-surface p-4 shadow-card md:p-5">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-base font-semibold tracking-tight text-ink">{title}</h2>
        <p className="text-xs font-semibold tabular-nums text-muted">{total}</p>
      </div>
      {hasValues && Chart ? (
        <div className="mt-3">
          <Chart data={data} />
        </div>
      ) : null}
      <ul className="mt-3 grid grid-cols-2 gap-2">
        {data.map((item) => (
          <li key={item.name} className="flex items-center justify-between gap-2 rounded-lg bg-canvas px-2.5 py-2 text-sm">
            <span className="flex min-w-0 items-center gap-2 text-muted">
              <span className="size-2.5 shrink-0 rounded-full" style={{ background: item.fill }} aria-hidden="true" />
              <span className="truncate">{item.name}</span>
            </span>
            <span className="font-semibold tabular-nums text-ink">{item.value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

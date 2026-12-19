import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildCsv } from "./csv.ts";
import { addDays, dueGroup, isOverdue, isValidISODate, startOfWeek, todayISO } from "./dates.ts";
import { buildReport, filterTasks, openTaskCount } from "./report.ts";
import { buildDemo } from "./seed.ts";

describe("kontrol dates and demo", () => {
  const now = new Date(2026, 11, 18, 15, 0, 0);
  const today = todayISO(now);
  const demo = buildDemo(now);

  it("uses the local calendar and a Monday week", () => {
    assert.equal(today, "2026-12-18");
    assert.equal(startOfWeek(today), "2026-12-14");
    assert.equal(addDays(today, 3), "2026-12-21");
    assert.equal(isValidISODate("2026-02-31"), false);
    assert.equal(dueGroup("2026-12-17", "progress", today), "overdue");
    assert.equal(dueGroup("2026-12-18", "new", today), "today");
    assert.equal(dueGroup("2026-12-21", "new", today), "soon");
    assert.equal(dueGroup("2026-12-22", "new", today), "later");
    assert.equal(dueGroup("2026-12-17", "done", today), null);
    assert.equal(isOverdue("2026-12-17", "done", today), false);
  });

  it("seeds a coherent workspace", () => {
    assert.ok(demo.employees.length >= 8);
    assert.ok(demo.tasks.length >= 20);
    const ids = new Set(demo.employees.map((employee) => employee.id));
    const groups = { overdue: 0, today: 0, soon: 0, later: 0 };
    for (const task of demo.tasks) {
      assert.ok(ids.has(task.assigneeId));
      assert.equal(isValidISODate(task.dueDate), true);
      if (task.status === "done") assert.ok(task.completedAt);
      else assert.equal(task.completedAt, null);
      const group = dueGroup(task.dueDate, task.status, today);
      if (group) groups[group] += 1;
    }
    assert.ok(groups.overdue >= 2);
    assert.ok(groups.today >= 2);
    assert.ok(groups.soon >= 2);
    assert.ok(groups.later >= 2);
    for (const status of ["new", "progress", "review", "done"] as const) {
      assert.ok(demo.tasks.some((task) => task.status === status));
    }
    for (const priority of ["low", "medium", "high"] as const) {
      assert.ok(demo.tasks.some((task) => task.priority === priority));
    }
    assert.ok(demo.history.some((entry) => entry.action === "task_status"));
    assert.ok(demo.history.some((entry) => entry.summary.includes("статус изменён")));
  });

  it("filters and reports real records", () => {
    const rows = filterTasks(
      demo.tasks,
      { q: "отчёт", status: "progress", assignee: "emp-2", priority: "high", due: "overdue" },
      today,
    );
    assert.equal(rows.length, 1);
    assert.equal(rows[0]?.title, "Подготовить ежемесячный отчёт");
    const report = buildReport(demo.tasks, demo.employees, "custom", today, today, today);
    assert.ok(report.created.some((task) => task.title.includes("доступы")));
    assert.ok(report.completed.some((task) => task.title.includes("контакты")));
    assert.ok(openTaskCount(demo.tasks, "emp-1") > 0);
    const past = buildReport(demo.tasks, demo.employees, "custom", "2020-01-01", "2020-01-31", today);
    assert.equal(past.empty, true);
    assert.equal(past.created.length, 0);
  });

  it("builds an Excel-friendly csv", () => {
    const csv = buildCsv(demo.tasks, demo.employees, "dmy");
    assert.equal(csv.charCodeAt(0), 0xfeff);
    assert.ok(csv.includes("Подготовить ежемесячный отчёт"));
    assert.ok(csv.includes(";"));
    assert.ok(csv.includes("\r\n"));
    assert.ok(csv.includes("Марина Орлова"));
  });
});

import { F as todayISO, I as useKontrol, _ as dueGroup, j as priorityRank, m as TaskLine, t as AppShell } from "./shell-DafNjpbB.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/deadlines-BqRvRw6I.js
var import_jsx_runtime = require_jsx_runtime();
var GROUPS = [
	{
		id: "overdue",
		title: "Просроченные",
		hint: "Срок уже прошёл",
		edge: "border-l-coral",
		count: "text-late"
	},
	{
		id: "today",
		title: "Срок сегодня",
		hint: "Нужно закрыть сегодня",
		edge: "border-l-orange",
		count: "text-soon"
	},
	{
		id: "soon",
		title: "Ближайшие 3 дня",
		hint: "Завтра и ещё два дня",
		edge: "border-l-primary",
		count: "text-primary"
	},
	{
		id: "later",
		title: "Позднее",
		hint: "Срок позже трёх дней",
		edge: "border-l-calm",
		count: "text-calm"
	}
];
function DeadlinesPage() {
	const tasks = useKontrol((state) => state.tasks);
	const employees = useKontrol((state) => state.employees);
	const dateFormat = useKontrol((state) => state.settings.dateFormat);
	const openDialog = useKontrol((state) => state.openDialog);
	const today = todayISO();
	const grouped = /* @__PURE__ */ new Map();
	for (const group of GROUPS) grouped.set(group.id, []);
	for (const task of tasks) {
		const group = dueGroup(task.dueDate, task.status, today);
		if (!group) continue;
		grouped.get(group)?.push(task);
	}
	for (const list of grouped.values()) list.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || priorityRank(b.priority) - priorityRank(a.priority));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Контроль сроков",
		subtitle: "Незавершённые задачи по группам. Просрочка — это срок раньше сегодняшней даты при статусе, отличном от «Выполнена».",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 lg:grid-cols-2",
			children: GROUPS.map((group) => {
				const list = grouped.get(group.id) ?? [];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: `rounded-xl border-l-4 bg-surface p-4 shadow-card md:p-5 ${group.edge}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-semibold tracking-tight text-ink",
							children: group.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted",
							children: group.hint
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-3xl font-bold tabular-nums ${group.count}`,
							children: list.length
						})]
					}), list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-muted",
						children: "В этой группе нет задач."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 divide-y divide-line",
						children: list.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskLine, {
							task,
							employees,
							today,
							dateFormat,
							onOpen: () => openDialog({
								type: "task-view",
								taskId: task.id
							})
						}) }, task.id))
					})]
				}, group.id);
			})
		})
	});
}
export { DeadlinesPage as component };

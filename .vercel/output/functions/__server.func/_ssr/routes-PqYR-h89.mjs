import { a as Timer, g as CircleCheck, u as ListTodo, x as AlarmClock } from "../_libs/lucide-react.mjs";
import { A as priorityLabel, D as isOverdue, F as todayISO, I as useKontrol, N as statusLabel, c as PRIORITY_ORDER, d as STATUS_ORDER, f as StatCard, m as TaskLine, s as PRIORITY_COLOR, t as AppShell, u as STATUS_COLOR, w as formatDateTime } from "./shell-DafNjpbB.mjs";
import { t as ChartBox } from "./chart-box-BE7LPpdr.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-PqYR-h89.js
var import_jsx_runtime = require_jsx_runtime();
function OverviewPage() {
	const tasks = useKontrol((state) => state.tasks);
	const employees = useKontrol((state) => state.employees);
	const history = useKontrol((state) => state.history);
	const dateFormat = useKontrol((state) => state.settings.dateFormat);
	const openDialog = useKontrol((state) => state.openDialog);
	const today = todayISO();
	const total = tasks.length;
	const done = tasks.filter((task) => task.status === "done").length;
	const active = tasks.filter((task) => task.status !== "done").length;
	const overdue = tasks.filter((task) => isOverdue(task.dueDate, task.status, today)).length;
	const completion = total ? Math.round(done / total * 100) : 0;
	const byStatus = STATUS_ORDER.map((status) => ({
		name: statusLabel(status),
		value: tasks.filter((task) => task.status === status).length,
		fill: STATUS_COLOR[status]
	}));
	const byPriority = PRIORITY_ORDER.map((priority) => ({
		name: priorityLabel(priority),
		value: tasks.filter((task) => task.priority === priority).length,
		fill: PRIORITY_COLOR[priority]
	}));
	const upcoming = tasks.filter((task) => task.status !== "done" && task.dueDate >= today).sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.number - b.number).slice(0, 5);
	const late = tasks.filter((task) => isOverdue(task.dueDate, task.status, today)).sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.number - b.number).slice(0, 5);
	const recent = history.slice(0, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Обзор",
		subtitle: "Управление задачами без хаоса",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Всего задач",
						value: total,
						hint: "В рабочем пространстве",
						icon: ListTodo,
						tone: "calm"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Выполнено",
						value: done,
						hint: "Статус «Выполнена»",
						icon: CircleCheck,
						tone: "teal",
						progress: completion
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "В работе",
						value: active,
						hint: "Ещё не завершены",
						icon: Timer,
						tone: "primary"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						label: "Просрочено",
						value: overdue,
						hint: "Срок раньше сегодня",
						icon: AlarmClock,
						tone: overdue ? "coral" : "calm"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartBox, {
					title: "Задачи по статусам",
					data: byStatus
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartBox, {
					title: "Задачи по приоритетам",
					data: byPriority
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskBlock, {
					title: "Ближайшие сроки",
					empty: "Нет задач со сроком сегодня или позже.",
					tasks: upcoming,
					employees,
					today,
					dateFormat,
					accent: "bg-primary",
					onOpen: (taskId) => openDialog({
						type: "task-view",
						taskId
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskBlock, {
					title: "Просроченные задачи",
					empty: "Просроченных задач нет.",
					tasks: late,
					employees,
					today,
					dateFormat,
					accent: "bg-coral",
					onOpen: (taskId) => openDialog({
						type: "task-view",
						taskId
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 rounded-xl bg-surface p-4 shadow-card md:p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-semibold tracking-tight text-ink",
					children: "Последние изменения"
				}), recent.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: "История пока пуста."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 divide-y divide-line",
					children: recent.map((entry) => {
						const task = entry.entityType === "task" ? tasks.find((item) => item.id === entry.entityId) : void 0;
						const employee = entry.entityType === "employee" ? employees.find((item) => item.id === entry.entityId) : void 0;
						const open = task ? () => openDialog({
							type: "task-view",
							taskId: task.id
						}) : employee ? () => openDialog({
							type: "employee-view",
							employeeId: employee.id
						}) : null;
						const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium text-ink",
							children: entry.summary
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block text-xs text-muted",
							children: formatDateTime(entry.at, dateFormat)
						})] });
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "py-1",
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: open,
								className: "w-full rounded-lg px-2 py-2 text-left hover:bg-canvas",
								children: body
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "px-2 py-2",
								children: body
							})
						}, entry.id);
					})
				})]
			})
		]
	});
}
function TaskBlock({ title, empty, tasks, employees, today, dateFormat, accent, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-xl bg-surface p-4 shadow-card md:p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `size-2 rounded-full ${accent}`,
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-base font-semibold tracking-tight text-ink",
				children: title
			})]
		}), tasks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: empty
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-1 divide-y divide-line",
			children: tasks.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskLine, {
				task,
				employees,
				today,
				dateFormat,
				onOpen: () => onOpen(task.id)
			}) }, task.id))
		})]
	});
}
export { OverviewPage as component };

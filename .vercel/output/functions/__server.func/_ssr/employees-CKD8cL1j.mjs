import { t as clsx } from "../_libs/clsx.mjs";
import { F as todayISO, I as useKontrol, n as Button, r as EmptyState, t as AppShell, y as employeeWorkload } from "./shell-DafNjpbB.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/employees-CKD8cL1j.js
var import_jsx_runtime = require_jsx_runtime();
function EmployeesPage() {
	const employees = useKontrol((state) => state.employees);
	const tasks = useKontrol((state) => state.tasks);
	const openDialog = useKontrol((state) => state.openDialog);
	const today = todayISO();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "Сотрудники",
		subtitle: "Справочник демонстрационной команды и загрузка по назначенным задачам.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			onClick: () => openDialog({
				type: "employee-form",
				mode: "create"
			}),
			children: "Добавить сотрудника"
		}),
		children: employees.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: "Сотрудников нет",
			text: "Добавьте сотрудника, чтобы назначать на него задачи."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "grid gap-3 sm:grid-cols-2",
			children: employees.map((employee, index) => {
				const stats = employeeWorkload(tasks, employee.id, today);
				const completion = stats.total ? Math.round(stats.done / stats.total * 100) : 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-xl bg-surface p-4 shadow-card md:p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex w-full items-center gap-3 text-left",
							onClick: () => openDialog({
								type: "employee-view",
								employeeId: employee.id
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: clsx("grid size-11 shrink-0 place-items-center rounded-xl text-sm font-bold text-on-primary", AVATAR[index % AVATAR.length]),
								"aria-hidden": "true",
								children: initials(employee.name)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block break-words text-base font-semibold",
									children: employee.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 block text-sm text-muted",
									children: employee.position
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 grid grid-cols-4 gap-2 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Всего",
									value: stats.total
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Выполнено",
									value: stats.done,
									tone: "text-done"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "В работе",
									value: stats.active,
									tone: "text-primary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Просрочено",
									value: stats.overdue,
									tone: stats.overdue > 0 ? "text-late" : "text-ink"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "meter-track mt-4",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full bg-teal",
								style: { width: `${completion}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "secondary",
									onClick: () => openDialog({
										type: "employee-view",
										employeeId: employee.id
									}),
									children: "Карточка"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "secondary",
									onClick: () => openDialog({
										type: "employee-form",
										mode: "edit",
										employeeId: employee.id
									}),
									children: "Изменить"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "danger",
									onClick: () => {
										if (stats.active > 0) {
											openDialog({
												type: "blocked-employee",
												employeeId: employee.id,
												count: stats.active
											});
											return;
										}
										openDialog({
											type: "confirm-delete-employee",
											employeeId: employee.id
										});
									},
									children: "Удалить"
								})
							]
						})
					]
				}, employee.id);
			})
		})
	});
}
var AVATAR = [
	"bg-primary",
	"bg-done",
	"bg-violet-ink",
	"bg-calm"
];
function initials(name) {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase() || "С";
}
function Stat({ label, value, tone = "text-ink" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 rounded-lg bg-canvas px-0.5 py-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-[11px] leading-tight text-muted",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: `mt-1 text-lg font-bold tabular-nums ${tone}`,
			children: value
		})]
	});
}
export { EmployeesPage as component };

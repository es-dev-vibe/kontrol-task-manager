import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { E as historyFiltersActive, F as todayISO, I as useKontrol, T as historyActionLabel, a as FilterSelect, b as filterHistory, i as FilterNote, n as Button, o as HISTORY_ACTIONS, r as EmptyState, t as AppShell, w as formatDateTime } from "./shell-DafNjpbB.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/history-DAepOYzT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function HistoryPage() {
	const history = useKontrol((state) => state.history);
	const tasks = useKontrol((state) => state.tasks);
	const employees = useKontrol((state) => state.employees);
	const dateFormat = useKontrol((state) => state.settings.dateFormat);
	const openDialog = useKontrol((state) => state.openDialog);
	const today = todayISO();
	const [query, setQuery] = (0, import_react.useState)("");
	const [action, setAction] = (0, import_react.useState)("");
	const [preset, setPreset] = (0, import_react.useState)("all");
	const [from, setFrom] = (0, import_react.useState)(today);
	const [to, setTo] = (0, import_react.useState)(today);
	const filters = {
		q: query,
		action,
		preset,
		from,
		to
	};
	const active = historyFiltersActive(filters);
	const result = filterHistory(history, filters, today);
	const note = result.invalidPeriod ? "Укажите корректный период" : !active ? "Фильтры не применены" : result.rows.length ? `Найдены записи: ${result.rows.length}` : "Ничего не найдено";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "История изменений",
		subtitle: "Журнал сохраняется отдельно от карточек: удаление задачи или сотрудника не стирает запись.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl bg-surface p-4 shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1.5 block text-sm font-medium",
								children: "Поиск"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (event) => setQuery(event.target.value),
								placeholder: "Название задачи, сотрудник или значение",
								className: "h-11 w-full rounded-lg border border-line bg-canvas px-3 text-sm"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Тип действия"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FilterSelect, {
							value: action,
							onChange: (event) => setAction(event.target.value),
							"aria-label": "Фильтр по типу действия",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Все действия"
							}), HISTORY_ACTIONS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item,
								children: historyActionLabel(item)
							}, item))]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Период"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FilterSelect, {
							value: preset,
							onChange: (event) => setPreset(event.target.value),
							"aria-label": "Фильтр по периоду",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "Всё время"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "week",
									children: "Текущая неделя"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "month",
									children: "Текущий месяц"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "30",
									children: "Последние 30 дней"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "custom",
									children: "Произвольный период"
								})
							]
						})] }),
						preset === "custom" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Начало"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							value: from,
							onChange: (event) => setFrom(event.target.value),
							className: "h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Конец"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "date",
							value: to,
							onChange: (event) => setTo(event.target.value),
							className: "h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
						})] })] }) : null
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterNote, { children: note }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					disabled: !active,
					onClick: () => {
						setQuery("");
						setAction("");
						setPreset("all");
					},
					children: "Сбросить фильтры"
				})]
			}),
			result.invalidPeriod ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "Период указан неверно",
					text: "Проверьте даты произвольного периода."
				})
			}) : result.rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: active ? "Ничего не найдено" : "История пуста",
					text: active ? "Нет записей по выбранным условиям." : "Записи появятся, когда вы создадите или измените задачу или сотрудника."
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-3",
				children: result.rows.map((entry) => {
					const task = entry.entityType === "task" ? tasks.find((item) => item.id === entry.entityId) : void 0;
					const employee = entry.entityType === "employee" ? employees.find((item) => item.id === entry.entityId) : void 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: clsx("rounded-xl border-l-4 bg-surface p-4 shadow-card", actionEdge(entry.action)),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: clsx("rounded-full px-2.5 py-1 text-xs font-semibold", actionPill(entry.action)),
									children: historyActionLabel(entry.action)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-medium tabular-nums text-muted",
									children: formatDateTime(entry.at, dateFormat)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm font-medium text-pretty text-ink",
								children: entry.summary
							}),
							entry.field ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted",
								children: [
									entry.field,
									": ",
									entry.oldValue ?? "—",
									" → ",
									entry.newValue ?? "—"
								]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted",
								children: task ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "font-semibold text-primary",
									onClick: () => openDialog({
										type: "task-view",
										taskId: task.id
									}),
									children: "Открыть задачу"
								}) : employee ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "font-semibold text-primary",
									onClick: () => openDialog({
										type: "employee-view",
										employeeId: employee.id
									}),
									children: "Открыть сотрудника"
								}) : "Объект удалён, название сохранено в записи"
							})
						]
					}, entry.id);
				})
			})
		]
	});
}
function actionEdge(action) {
	if (action.endsWith("_delete")) return "border-l-coral";
	if (action === "task_status") return "border-l-teal";
	if (action === "task_due") return "border-l-orange";
	if (action.endsWith("_create")) return "border-l-primary";
	return "border-l-violet";
}
function actionPill(action) {
	if (action.endsWith("_delete")) return "bg-late-soft text-late";
	if (action === "task_status") return "bg-done-soft text-done";
	if (action === "task_due") return "bg-soon-soft text-soon";
	if (action.endsWith("_create")) return "bg-primary-soft text-primary";
	return "bg-violet-soft text-violet-ink";
}
export { HistoryPage as component };

import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as ArrowDown, c as Pencil, i as Trash2, y as ArrowUp } from "../_libs/lucide-react.mjs";
import { A as priorityLabel, C as formatDate, D as isOverdue, F as todayISO, I as useKontrol, M as sortTasks, N as statusLabel, O as isStatus, P as taskCode, S as filtersActive, _ as dueGroup, a as FilterSelect, c as PRIORITY_ORDER, d as STATUS_ORDER, h as assigneeName, i as FilterNote, k as localDateOfInstant, l as PriorityBadge, n as Button, p as StatusBadge, r as EmptyState, t as AppShell, v as dueTextClass, w as formatDateTime, x as filterTasks } from "./shell-DafNjpbB.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { n as Route } from "./router-ja9SS3zg.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/tasks-BuMl564-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TasksPage() {
	const search = Route.useSearch();
	const tasks = useKontrol((state) => state.tasks);
	const employees = useKontrol((state) => state.employees);
	const dateFormat = useKontrol((state) => state.settings.dateFormat);
	const openDialog = useKontrol((state) => state.openDialog);
	const setTaskStatus = useKontrol((state) => state.setTaskStatus);
	const [query, setQuery] = (0, import_react.useState)(search.q);
	const [status, setStatus] = (0, import_react.useState)(search.status);
	const [assignee, setAssignee] = (0, import_react.useState)(search.assignee);
	const [priority, setPriority] = (0, import_react.useState)(search.priority);
	const [due, setDue] = (0, import_react.useState)(search.due);
	const [sort, setSort] = (0, import_react.useState)({
		key: "due",
		dir: "asc"
	});
	const today = todayISO();
	(0, import_react.useEffect)(() => {
		if (search.assignee) setAssignee(search.assignee);
		if (search.status) setStatus(search.status);
		if (search.priority) setPriority(search.priority);
		if (search.due) setDue(search.due);
		if (search.q) setQuery(search.q);
	}, [
		search.assignee,
		search.status,
		search.priority,
		search.due,
		search.q
	]);
	const filters = {
		q: query,
		status,
		assignee,
		priority,
		due
	};
	const active = filtersActive(filters);
	const rows = (0, import_react.useMemo)(() => sortTasks(filterTasks(tasks, filters, today), sort.key, sort.dir), [
		tasks,
		query,
		status,
		assignee,
		priority,
		due,
		sort,
		today
	]);
	const note = !active ? "Фильтры не применены" : rows.length > 0 ? `Найдены задачи: ${rows.length}` : "Ничего не найдено";
	const reset = () => {
		setQuery("");
		setStatus("");
		setAssignee("");
		setPriority("");
		setDue("");
	};
	const toggleSort = (key) => {
		setSort((current) => current.key === key ? {
			key,
			dir: current.dir === "asc" ? "desc" : "asc"
		} : {
			key,
			dir: "asc"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Все задачи",
		subtitle: "Реестр поручений: поиск, фильтры, сроки и статусы.",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			onClick: () => openDialog({
				type: "task-form",
				mode: "create"
			}),
			children: "Добавить задачу"
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl bg-surface p-4 shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "sm:col-span-2 lg:col-span-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1.5 block text-sm font-medium",
								children: "Поиск по названию"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (event) => setQuery(event.target.value),
								placeholder: "Например, отчёт",
								className: "h-11 w-full rounded-lg border border-line bg-canvas px-3 text-sm transition-colors hover:border-primary/35"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Статус"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FilterSelect, {
							value: status,
							onChange: (event) => setStatus(event.target.value),
							"aria-label": "Фильтр по статусу",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Все статусы"
							}), STATUS_ORDER.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item,
								children: statusLabel(item)
							}, item))]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Ответственный"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FilterSelect, {
							value: assignee,
							onChange: (event) => setAssignee(event.target.value),
							"aria-label": "Фильтр по ответственному",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Все сотрудники"
							}), employees.map((employee) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: employee.id,
								children: employee.name
							}, employee.id))]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Приоритет"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FilterSelect, {
							value: priority,
							onChange: (event) => setPriority(event.target.value),
							"aria-label": "Фильтр по приоритету",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "Все приоритеты"
							}), PRIORITY_ORDER.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: item,
								children: priorityLabel(item)
							}, item))]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-1.5 block text-sm font-medium",
							children: "Срок"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FilterSelect, {
							value: due,
							onChange: (event) => setDue(event.target.value),
							"aria-label": "Фильтр по сроку",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Все сроки"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "overdue",
									children: "Просроченные"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "today",
									children: "Срок сегодня"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "soon",
									children: "Ближайшие 3 дня"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "later",
									children: "Позднее"
								})
							]
						})] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterNote, { children: note }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortButton, {
							label: "Срок",
							active: sort.key === "due",
							dir: sort.dir,
							onClick: () => toggleSort("due")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortButton, {
							label: "Дата создания",
							active: sort.key === "created",
							dir: sort.dir,
							onClick: () => toggleSort("created")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortButton, {
							label: "Приоритет",
							active: sort.key === "priority",
							dir: sort.dir,
							onClick: () => toggleSort("priority")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "secondary",
							onClick: reset,
							disabled: !active,
							children: "Сбросить фильтры"
						})
					]
				})]
			}),
			rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: active ? "Ничего не найдено" : "Задач пока нет",
					text: active ? "Нет задач по выбранным условиям. Сбросьте фильтры или измените запрос." : "Добавьте первую задачу, чтобы начать контроль исполнения."
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid gap-3 lg:hidden",
				children: rows.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: clsx("rounded-xl border-l-4 bg-surface p-4 shadow-card", rowEdge(task.status, task.dueDate, today)),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "w-full text-left",
							onClick: () => openDialog({
								type: "task-view",
								taskId: task.id
							}),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold tracking-wide text-muted",
									children: taskCode(task.number)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block break-words font-semibold",
									children: task.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 block text-sm text-muted",
									children: assigneeName(task, employees)
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 grid grid-cols-2 gap-2 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted",
								children: "Создана"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums",
								children: formatDateTime(task.createdAt, dateFormat)
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted",
								children: "Срок"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: clsx("tabular-nums", dueTextClass(task.dueDate, task.status, today)),
								children: formatDate(task.dueDate, dateFormat)
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriorityBadge, { priority: task.priority }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: task.status })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-3 block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-1 block text-xs text-muted",
								children: "Статус"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterSelect, {
								"aria-label": `Статус задачи ${task.title}`,
								value: task.status,
								onChange: (event) => {
									if (isStatus(event.target.value)) setTaskStatus(task.id, event.target.value);
								},
								children: STATUS_ORDER.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: item,
									children: statusLabel(item)
								}, item))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								onClick: () => openDialog({
									type: "task-form",
									mode: "edit",
									taskId: task.id
								}),
								children: "Изменить"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "danger",
								onClick: () => openDialog({
									type: "confirm-delete-task",
									taskId: task.id
								}),
								children: "Удалить"
							})]
						})
					]
				}, task.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 hidden overflow-hidden rounded-xl bg-surface shadow-card lg:block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full table-fixed text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-canvas text-xs font-semibold tracking-wide text-muted uppercase",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-24 px-4 py-3 font-semibold",
								children: "ID"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-semibold",
								children: "Название"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-40 px-3 py-3 font-semibold",
								children: "Ответственный"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-32 px-3 py-3 font-semibold",
								children: "Срок"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-40 px-3 py-3 font-semibold",
								children: "Статус"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "w-24 px-1 py-3 font-semibold",
								children: "Действия"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rows.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-line transition-colors hover:bg-primary-soft/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-4 py-3 align-top text-xs font-semibold tracking-wide text-muted tabular-nums",
								children: taskCode(task.number)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
								className: "overflow-hidden px-3 py-3 align-top",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "block w-full truncate text-left font-semibold text-ink hover:text-primary",
									onClick: () => openDialog({
										type: "task-view",
										taskId: task.id
									}),
									children: task.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-1.5 flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriorityBadge, { priority: task.priority }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted tabular-nums",
										children: ["создана ", formatDate(localDateOfInstant(task.createdAt), dateFormat)]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "truncate px-3 py-3 align-top",
								children: assigneeName(task, employees)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: clsx("px-3 py-3 align-top tabular-nums", dueTextClass(task.dueDate, task.status, today)),
								children: formatDate(task.dueDate, dateFormat)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-3 py-3 align-top",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									"aria-label": `Статус задачи ${task.title}`,
									value: task.status,
									onChange: (event) => {
										if (isStatus(event.target.value)) setTaskStatus(task.id, event.target.value);
									},
									className: "h-11 w-full rounded-lg border border-line bg-surface px-2 text-sm",
									children: STATUS_ORDER.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: item,
										children: statusLabel(item)
									}, item))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-1 py-3 align-top",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "inline-flex size-11 items-center justify-center rounded-lg text-primary hover:bg-primary-soft",
										"aria-label": `Редактировать ${task.title}`,
										onClick: () => openDialog({
											type: "task-form",
											mode: "edit",
											taskId: task.id
										}),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
											className: "size-4",
											"aria-hidden": "true"
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "inline-flex size-11 items-center justify-center rounded-lg text-late hover:bg-late-soft",
										"aria-label": `Удалить ${task.title}`,
										onClick: () => openDialog({
											type: "confirm-delete-task",
											taskId: task.id
										}),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
											className: "size-4",
											"aria-hidden": "true"
										})
									})]
								})
							})
						]
					}, task.id)) })]
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted",
				children: "В таблице показаны основные поля. Описание и комментарий открываются в карточке задачи."
			})
		]
	});
}
function rowEdge(status, dueDate, today) {
	if (isOverdue(dueDate, status, today)) return "border-l-coral";
	if (dueGroup(dueDate, status, today) === "today") return "border-l-orange";
	if (status === "done") return "border-l-teal";
	if (status === "new") return "border-l-violet";
	if (status === "review") return "border-l-orange";
	return "border-l-primary";
}
function SortButton({ label, active, dir, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		className: active ? "inline-flex h-11 items-center gap-1 rounded-lg bg-primary px-3 text-sm font-semibold text-on-primary shadow-primary" : "inline-flex h-11 items-center gap-1 rounded-lg border border-line bg-surface px-3 text-sm font-medium hover:bg-primary-soft",
		children: [label, active ? dir === "asc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
			className: "size-4",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
			className: "size-4",
			"aria-hidden": "true"
		}) : null]
	});
}
export { TasksPage as component };

import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { g as CircleCheck, h as CircleDashed, m as FilePlus2, s as Percent, x as AlarmClock } from "../_libs/lucide-react.mjs";
import { A as priorityLabel, C as formatDate, F as todayISO, I as useKontrol, N as statusLabel, P as taskCode, f as StatCard, g as buildReport, h as assigneeName, k as localDateOfInstant, n as Button, r as EmptyState, t as AppShell, w as formatDateTime } from "./shell-DafNjpbB.mjs";
import { t as ChartBox } from "./chart-box-BE7LPpdr.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/reports-ds0Gczer.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cell(value) {
	return `"${value.replace(/"/g, "\"\"")}"`;
}
function buildCsv(tasks, employees, format) {
	return `\uFEFF${[[
		"ID",
		"Название",
		"Описание",
		"Ответственный",
		"Дата создания",
		"Срок исполнения",
		"Приоритет",
		"Статус",
		"Комментарий"
	], ...tasks.map((task) => [
		taskCode(task.number),
		task.title,
		task.description,
		assigneeName(task, employees),
		formatDateTime(task.createdAt, format),
		formatDate(task.dueDate, format),
		priorityLabel(task.priority),
		statusLabel(task.status),
		task.comment
	])].map((row) => row.map(cell).join(";")).join("\r\n")}`;
}
function csvFilename(today) {
	return `kontrol-zadachi-${localDateOfInstant(`${today}T12:00:00`) || today}.csv`;
}
function downloadCsv(filename, content) {
	const blob = new Blob([content], { type: "text/csv;charset=utf-8" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
var PRESETS = [
	{
		id: "week",
		label: "Текущая неделя"
	},
	{
		id: "month",
		label: "Текущий месяц"
	},
	{
		id: "30",
		label: "Последние 30 дней"
	},
	{
		id: "custom",
		label: "Произвольный период"
	}
];
function ReportsPage() {
	const tasks = useKontrol((state) => state.tasks);
	const employees = useKontrol((state) => state.employees);
	const dateFormat = useKontrol((state) => state.settings.dateFormat);
	const today = todayISO();
	const [preset, setPreset] = (0, import_react.useState)("week");
	const [from, setFrom] = (0, import_react.useState)(today);
	const [to, setTo] = (0, import_react.useState)(today);
	const [notice, setNotice] = (0, import_react.useState)("");
	const report = buildReport(tasks, employees, preset, from, to, today);
	const maxLoad = report.load.reduce((max, row) => Math.max(max, row.count), 0);
	const exportCsv = () => {
		if (!report.range) return;
		downloadCsv(csvFilename(today), buildCsv(report.exportTasks, employees, dateFormat));
		setNotice(report.exportTasks.length === 0 ? "Файл CSV сохранён. За период нет задач — в файле только строка заголовков." : `Файл CSV сохранён. Задач в файле: ${report.exportTasks.length}.`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Отчёты",
		subtitle: "Показатели считаются по задачам приложения. Созданные — по дате создания, выполненные — по дате перевода в статус «Выполнена».",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			onClick: exportCsv,
			disabled: !report.range,
			children: "Экспорт CSV"
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "inline-flex max-w-full flex-wrap gap-1 rounded-xl bg-surface p-1 shadow-card",
				children: PRESETS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setPreset(item.id);
						setNotice("");
					},
					className: preset === item.id ? "h-11 rounded-lg bg-primary px-3 text-sm font-semibold text-on-primary shadow-primary" : "h-11 rounded-lg px-3 text-sm font-medium text-ink hover:bg-primary-soft",
					children: item.label
				}, item.id))
			}),
			preset === "custom" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1 block text-sm font-medium",
					children: "Начало"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "date",
					value: from,
					onChange: (event) => setFrom(event.target.value),
					className: "h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-1 block text-sm font-medium",
					children: "Конец"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "date",
					value: to,
					onChange: (event) => setTo(event.target.value),
					className: "h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
				})] })]
			}) : null,
			!report.range ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "Период указан неверно",
					text: "Укажите корректные даты: начало периода не позже конца."
				})
			}) : report.empty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "За выбранный период нет задач",
					text: `С ${formatDate(report.range.from, dateFormat)} по ${formatDate(report.range.to, dateFormat)} нет ни созданных, ни выполненных задач. Цифры не подставляются.`
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm text-muted",
					children: [
						"Период: ",
						formatDate(report.range.from, dateFormat),
						" — ",
						formatDate(report.range.to, dateFormat),
						". В выгрузку попадают задачи, созданные или выполненные в этом периоде."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Создано",
							value: report.created.length,
							icon: FilePlus2,
							tone: "primary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Выполнено",
							value: report.completed.length,
							icon: CircleCheck,
							tone: "teal"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Незавершено",
							value: report.unfinished,
							icon: CircleDashed,
							tone: "violet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Процент выполнения",
							value: report.percent === null ? "—" : `${report.percent}%`,
							icon: Percent,
							tone: "calm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
							label: "Просрочено",
							value: report.overdue,
							icon: AlarmClock,
							tone: report.overdue ? "coral" : "calm"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs text-muted",
					children: "Незавершённые, процент и просрочка считаются среди задач, созданных в периоде. Процент — доля уже выполненных среди них."
				}),
				report.created.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						title: "Нет задач, созданных в периоде",
						text: "Диаграммы распределения и нагрузка строятся по созданным задачам. Выполненные в периоде показаны в карточке выше."
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-4 grid gap-4 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartBox, {
						title: "Распределение по статусам",
						data: report.byStatus
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartBox, {
						title: "Распределение по приоритетам",
						data: report.byPriority
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-4 rounded-xl bg-surface p-4 shadow-card md:p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold tracking-tight",
						children: "Нагрузка по ответственным"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 grid gap-4",
						children: report.load.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 truncate font-medium",
								children: row.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold tabular-nums text-ink",
								children: row.count
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "meter-track mt-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "meter-fill",
								style: { width: `${maxLoad ? Math.round(row.count / maxLoad * 100) : 0}%` }
							})
						})] }, row.id))
					})]
				})] })
			] }),
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 rounded-xl bg-done-soft px-4 py-3 text-sm font-medium text-done",
				role: "status",
				children: notice
			}) : null
		]
	});
}
export { ReportsPage as component };

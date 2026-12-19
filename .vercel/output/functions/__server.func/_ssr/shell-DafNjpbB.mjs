import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as useNavigate, f as useRouterState, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as ChartColumn, d as LayoutDashboard, f as Inbox, l as Menu, n as Users, o as Settings, p as History, r as TriangleAlert, t as X, u as ListTodo, v as CalendarClock } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/shell-DafNjpbB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function pad(value) {
	return String(value).padStart(2, "0");
}
function toLocalISODate(date) {
	return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
function todayISO(now = /* @__PURE__ */ new Date()) {
	return toLocalISODate(now);
}
function isValidISODate(value) {
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const [year, month, day] = value.split("-").map(Number);
	if (!year || !month || !day || month < 1 || month > 12 || day < 1 || day > 31) return false;
	const date = new Date(year, month - 1, day);
	return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}
function parseLocalISODate(value) {
	const [year, month, day] = value.split("-").map(Number);
	return new Date(year || 1970, (month || 1) - 1, day || 1);
}
function addDays(isoDate, days) {
	const date = parseLocalISODate(isoDate);
	date.setDate(date.getDate() + days);
	return toLocalISODate(date);
}
function instantOnDate(isoDate, hours, minutes = 0) {
	const date = parseLocalISODate(isoDate);
	date.setHours(hours, minutes, 0, 0);
	return date.toISOString();
}
function localDateOfInstant(instant) {
	const date = new Date(instant);
	if (Number.isNaN(date.getTime())) return "";
	return toLocalISODate(date);
}
function startOfWeek(isoDate) {
	const date = parseLocalISODate(isoDate);
	const day = date.getDay();
	const diff = day === 0 ? -6 : 1 - day;
	date.setDate(date.getDate() + diff);
	return toLocalISODate(date);
}
function endOfWeek(isoDate) {
	return addDays(startOfWeek(isoDate), 6);
}
function startOfMonth(isoDate) {
	const date = parseLocalISODate(isoDate);
	return toLocalISODate(new Date(date.getFullYear(), date.getMonth(), 1));
}
function endOfMonth(isoDate) {
	const date = parseLocalISODate(isoDate);
	return toLocalISODate(new Date(date.getFullYear(), date.getMonth() + 1, 0));
}
function inRange(isoDate, from, to) {
	return isoDate >= from && isoDate <= to;
}
var MONTHS = [
	"января",
	"февраля",
	"марта",
	"апреля",
	"мая",
	"июня",
	"июля",
	"августа",
	"сентября",
	"октября",
	"ноября",
	"декабря"
];
function formatDate(isoDate, format) {
	if (!isValidISODate(isoDate)) return isoDate || "—";
	const [year, month, day] = isoDate.split("-").map(Number);
	if (format === "iso") return isoDate;
	if (format === "long") return `${day} ${MONTHS[(month || 1) - 1]} ${year}`;
	return `${pad(day || 0)}.${pad(month || 0)}.${year}`;
}
function formatDateTime(instant, format) {
	const date = new Date(instant);
	if (Number.isNaN(date.getTime())) return "—";
	const clock = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
	return `${formatDate(toLocalISODate(date), format)}, ${clock}`;
}
function periodRange(preset, customFrom, customTo, today = todayISO()) {
	if (preset === "week") return {
		from: startOfWeek(today),
		to: endOfWeek(today)
	};
	if (preset === "month") return {
		from: startOfMonth(today),
		to: endOfMonth(today)
	};
	if (preset === "30") return {
		from: addDays(today, -29),
		to: today
	};
	if (!isValidISODate(customFrom) || !isValidISODate(customTo) || customFrom > customTo) return null;
	return {
		from: customFrom,
		to: customTo
	};
}
function dueGroup(dueDate, status, today = todayISO()) {
	if (status === "done") return null;
	if (dueDate < today) return "overdue";
	if (dueDate === today) return "today";
	if (dueDate <= addDays(today, 3)) return "soon";
	return "later";
}
function isOverdue(dueDate, status, today = todayISO()) {
	return status !== "done" && isValidISODate(dueDate) && dueDate < today;
}
function statusLabel(status) {
	switch (status) {
		case "new": return "Новая";
		case "progress": return "В работе";
		case "review": return "На проверке";
		case "done": return "Выполнена";
	}
}
function priorityLabel(priority) {
	switch (priority) {
		case "low": return "Низкий";
		case "medium": return "Средний";
		case "high": return "Высокий";
	}
}
function historyActionLabel(action) {
	switch (action) {
		case "task_create": return "Создание задачи";
		case "task_edit": return "Редактирование задачи";
		case "task_status": return "Изменение статуса";
		case "task_due": return "Изменение срока";
		case "task_delete": return "Удаление задачи";
		case "employee_create": return "Создание сотрудника";
		case "employee_edit": return "Редактирование сотрудника";
		case "employee_delete": return "Удаление сотрудника";
	}
}
function taskCode(number) {
	return `К-${String(number).padStart(4, "0")}`;
}
var STATUS_COLOR = {
	new: "var(--color-chart-violet)",
	progress: "var(--color-chart-blue)",
	review: "var(--color-chart-amber)",
	done: "var(--color-chart-teal)"
};
var PRIORITY_COLOR = {
	low: "var(--color-chart-slate)",
	medium: "var(--color-chart-amber)",
	high: "var(--color-chart-rose)"
};
var PRIORITY_RANK = {
	low: 0,
	medium: 1,
	high: 2
};
function priorityRank(priority) {
	return PRIORITY_RANK[priority];
}
var PEOPLE = [
	["Игорь Лебедев", "Руководитель проектов"],
	["Марина Орлова", "Финансовый аналитик"],
	["Павел Кузнецов", "Юрист"],
	["Елена Волкова", "Специалист по документообороту"],
	["Дмитрий Савельев", "Инженер"],
	["Ольга Никитина", "Менеджер по работе с клиентами"],
	["Сергей Морозов", "Системный администратор"],
	["Наталья Белова", "Бухгалтер"],
	["Алексей Григорьев", "Специалист по закупкам"]
];
var TASKS = [
	{
		title: "Подготовить ежемесячный отчёт",
		description: "Свести показатели отделов и подготовить пояснения для планёрки руководства.",
		assignee: 2,
		due: -4,
		created: -12,
		status: "progress",
		priority: "high",
		comment: "Свести данные по отделам до конца дня."
	},
	{
		title: "Проверить комплект документов",
		description: "Сверить комплект к договору поставки: спецификация, счета и доверенности.",
		assignee: 4,
		due: -2,
		created: -9,
		status: "review",
		priority: "high",
		comment: "Жду подпись юриста."
	},
	{
		title: "Согласовать график работ",
		description: "Согласовать график выездных работ на объект с подрядчиком и инженером.",
		assignee: 1,
		due: -1,
		created: -7,
		status: "progress",
		priority: "medium",
		comment: ""
	},
	{
		title: "Обновить базу данных",
		description: "Обновить справочник контрагентов и убрать дубли карточек.",
		assignee: 7,
		due: -6,
		created: -11,
		status: "new",
		priority: "high",
		comment: "Нужен доступ к серверу."
	},
	{
		title: "Проверить выполнение поручений",
		description: "Проверить статус поручений с прошлой планёрки и отметить закрытые.",
		assignee: 1,
		due: 0,
		created: -3,
		status: "progress",
		priority: "high",
		comment: "Сводка к планёрке."
	},
	{
		title: "Подготовить презентацию",
		description: "Собрать презентацию по итогам квартала для встречи с заказчиком.",
		assignee: 6,
		due: 0,
		created: -2,
		status: "new",
		priority: "medium",
		comment: ""
	},
	{
		title: "Согласовать договор с подрядчиком",
		description: "Проверить редакцию договора и направить замечания подрядчику.",
		assignee: 3,
		due: 1,
		created: -6,
		status: "progress",
		priority: "high",
		comment: "Версия 3 на согласовании."
	},
	{
		title: "Сверить акты выполненных работ",
		description: "Сопоставить акты с заявками и отметить расхождения для бухгалтерии.",
		assignee: 8,
		due: 2,
		created: -5,
		status: "review",
		priority: "medium",
		comment: ""
	},
	{
		title: "Запросить коммерческие предложения",
		description: "Запросить предложения у трёх поставщиков расходных материалов.",
		assignee: 9,
		due: 3,
		created: -1,
		status: "new",
		priority: "low",
		comment: "Три поставщика."
	},
	{
		title: "Обновить регламент делопроизводства",
		description: "Актуализировать порядок регистрации входящих и исходящих писем.",
		assignee: 4,
		due: 9,
		created: -8,
		status: "progress",
		priority: "medium",
		comment: "Черновик в папке регламентов."
	},
	{
		title: "Провести инвентаризацию склада",
		description: "Снять остатки по складу инструмента и сверить их с учётной ведомостью.",
		assignee: 5,
		due: 14,
		created: -4,
		status: "new",
		priority: "low",
		comment: ""
	},
	{
		title: "Подготовить ответ на претензию",
		description: "Подготовить проект ответа на претензию заказчика по срокам поставки.",
		assignee: 3,
		due: 6,
		created: -10,
		status: "progress",
		priority: "high",
		comment: "Срок ответа ограничен договором."
	},
	{
		title: "Закрыть авансовый отчёт",
		description: "Проверить чеки командировки и закрыть авансовый отчёт.",
		assignee: 8,
		due: -5,
		created: -16,
		status: "done",
		priority: "medium",
		comment: "Сдан в бухгалтерию.",
		completed: -4
	},
	{
		title: "Настроить резервное копирование",
		description: "Проверить расписание резервного копирования файлового сервера.",
		assignee: 7,
		due: -2,
		created: -13,
		status: "done",
		priority: "high",
		comment: "",
		completed: -1
	},
	{
		title: "Обновить контакты клиентов",
		description: "Обновить телефоны и адреса в карточках действующих клиентов.",
		assignee: 6,
		due: 1,
		created: -5,
		status: "done",
		priority: "low",
		comment: "Карточки в CRM обновлены.",
		completed: 0
	},
	{
		title: "Согласовать бюджет командировок",
		description: "Согласовать лимиты командировок на следующий месяц с руководителями отделов.",
		assignee: 2,
		due: 7,
		created: -3,
		status: "review",
		priority: "medium",
		comment: ""
	},
	{
		title: "Проверить сроки гарантии оборудования",
		description: "Сверить гарантийные сроки станков и отметить позиции к продлению.",
		assignee: 5,
		due: -9,
		created: -18,
		status: "progress",
		priority: "medium",
		comment: "Два станка вне гарантии."
	},
	{
		title: "Подготовить справку для руководства",
		description: "Подготовить краткую справку по открытым поручениям с рисками по срокам.",
		assignee: 1,
		due: 1,
		created: -1,
		status: "new",
		priority: "medium",
		comment: ""
	},
	{
		title: "Оформить заявку на канцтовары",
		description: "Собрать заявки отделов и оформить единый заказ канцтоваров.",
		assignee: 9,
		due: 4,
		created: -8,
		status: "done",
		priority: "low",
		comment: "",
		completed: -3
	},
	{
		title: "Собрать пакет для налоговой",
		description: "Собрать первичные документы для сдачи отчётности за период.",
		assignee: 8,
		due: 2,
		created: -6,
		status: "progress",
		priority: "high",
		comment: "Не хватает двух счетов."
	},
	{
		title: "Проверить доступы новых сотрудников",
		description: "Проверить, что новым сотрудникам выданы доступы к почте и диску.",
		assignee: 7,
		due: 8,
		created: 0,
		status: "new",
		priority: "medium",
		comment: ""
	},
	{
		title: "Согласовать макет коммерческого предложения",
		description: "Согласовать макет предложения для нового заказчика с руководителем.",
		assignee: 6,
		due: 3,
		created: -2,
		status: "review",
		priority: "medium",
		comment: "Макет у дизайнера."
	},
	{
		title: "Подписать дополнительные соглашения",
		description: "Подготовить дополнительные соглашения к действующим договорам аренды.",
		assignee: 3,
		due: 11,
		created: -2,
		status: "new",
		priority: "low",
		comment: ""
	},
	{
		title: "Разобрать входящую корреспонденцию",
		description: "Зарегистрировать входящие письма и передать их исполнителям.",
		assignee: 4,
		due: 0,
		created: -1,
		status: "review",
		priority: "low",
		comment: "Письма за вчера."
	}
];
function quote$1(value) {
	return `«${value}»`;
}
function buildDemo(now = /* @__PURE__ */ new Date()) {
	const today = todayISO(now);
	const employees = PEOPLE.map(([name, position], index) => ({
		id: `emp-${index + 1}`,
		name,
		position
	}));
	const tasks = TASKS.map((item, index) => {
		const employee = employees[item.assignee - 1];
		const createdDate = addDays(today, item.created);
		const completedAt = item.status === "done" && item.completed !== void 0 ? instantOnDate(addDays(today, item.completed), 16, 10) : null;
		return {
			id: `task-${1001 + index}`,
			number: 1001 + index,
			title: item.title,
			description: item.description,
			assigneeId: employee?.id ?? "",
			assigneeFallback: employee?.name ?? "",
			createdAt: instantOnDate(createdDate, 9 + index % 7, index * 7 % 60),
			dueDate: addDays(today, item.due),
			priority: item.priority,
			status: item.status,
			comment: item.comment,
			completedAt
		};
	});
	const history = [];
	let seq = 0;
	const push = (entry, order) => {
		seq += 1;
		history.push({
			...entry,
			id: `seed-${seq}`
		});
		return order;
	};
	employees.forEach((employee, index) => {
		push({
			at: instantOnDate(addDays(today, -21), 9, index * 5),
			action: "employee_create",
			entityType: "employee",
			entityId: employee.id,
			entityName: employee.name,
			field: null,
			oldValue: null,
			newValue: null,
			summary: `${employee.name} — сотрудник добавлен`
		}, index);
	});
	const natalia = employees[7];
	if (natalia) push({
		at: instantOnDate(addDays(today, -2), 11, 20),
		action: "employee_edit",
		entityType: "employee",
		entityId: natalia.id,
		entityName: natalia.name,
		field: "Должность",
		oldValue: "Помощник бухгалтера",
		newValue: natalia.position,
		summary: `${natalia.name} — изменено поле «Должность»: «Помощник бухгалтера» → «${natalia.position}»`
	}, 100);
	tasks.forEach((task, index) => {
		push({
			at: task.createdAt,
			action: "task_create",
			entityType: "task",
			entityId: task.id,
			entityName: task.title,
			field: null,
			oldValue: null,
			newValue: null,
			summary: `${quote$1(task.title)} — задача создана`
		}, 200 + index);
	});
	const report = tasks[0];
	if (report) {
		const previous = addDays(today, -7);
		push({
			at: instantOnDate(addDays(today, -8), 14, 5),
			action: "task_due",
			entityType: "task",
			entityId: report.id,
			entityName: report.title,
			field: "Срок исполнения",
			oldValue: formatDate(previous, "dmy"),
			newValue: formatDate(report.dueDate, "dmy"),
			summary: `${quote$1(report.title)} — срок изменён с ${quote$1(formatDate(previous, "dmy"))} на ${quote$1(formatDate(report.dueDate, "dmy"))}`
		}, 300);
	}
	const regulation = tasks[9];
	if (regulation) push({
		at: instantOnDate(addDays(today, -3), 12, 40),
		action: "task_edit",
		entityType: "task",
		entityId: regulation.id,
		entityName: regulation.title,
		field: "Комментарий",
		oldValue: "—",
		newValue: regulation.comment || "—",
		summary: `${quote$1(regulation.title)} — изменено поле «Комментарий»: «—» → «${regulation.comment || "—"}»`
	}, 301);
	tasks.forEach((task, index) => {
		if (task.status !== "done" || !task.completedAt) return;
		push({
			at: task.completedAt,
			action: "task_status",
			entityType: "task",
			entityId: task.id,
			entityName: task.title,
			field: "Статус",
			oldValue: "В работе",
			newValue: "Выполнена",
			summary: `${quote$1(task.title)} — статус изменён с «В работе» на «Выполнена»`
		}, 400 + index);
	});
	const indexed = history.map((entry, index) => ({
		entry,
		index
	}));
	indexed.sort((a, b) => b.entry.at.localeCompare(a.entry.at) || b.index - a.index);
	return {
		version: 1,
		initialized: true,
		employees,
		tasks,
		history: indexed.map((item) => item.entry),
		settings: {
			organizationName: "ООО «НордСервис»",
			currentUserName: "Анна Соколова",
			dateFormat: "dmy"
		},
		nextTaskNumber: 1001 + tasks.length,
		nextEmployeeNumber: employees.length + 1
	};
}
var STATUS_ORDER = [
	"new",
	"progress",
	"review",
	"done"
];
var PRIORITY_ORDER = [
	"low",
	"medium",
	"high"
];
var HISTORY_ACTIONS = [
	"task_create",
	"task_edit",
	"task_status",
	"task_due",
	"task_delete",
	"employee_create",
	"employee_edit",
	"employee_delete"
];
/** Единственная точка чтения и записи. Позже её можно заменить серверным API. */
var STORAGE_KEY = "kontrol-workspace-v1";
var STATUSES = new Set(STATUS_ORDER);
var PRIORITIES = new Set(PRIORITY_ORDER);
var ACTIONS = new Set(HISTORY_ACTIONS);
function isEmployee(value) {
	if (!value || typeof value !== "object") return false;
	const item = value;
	return typeof item.id === "string" && typeof item.name === "string" && typeof item.position === "string";
}
function isTask(value) {
	if (!value || typeof value !== "object") return false;
	const item = value;
	return typeof item.id === "string" && typeof item.number === "number" && typeof item.title === "string" && typeof item.description === "string" && typeof item.assigneeId === "string" && typeof item.assigneeFallback === "string" && typeof item.createdAt === "string" && isValidISODate(item.dueDate) && PRIORITIES.has(item.priority) && STATUSES.has(item.status) && typeof item.comment === "string" && (item.completedAt === null || typeof item.completedAt === "string");
}
function isHistory(value) {
	if (!value || typeof value !== "object") return false;
	const item = value;
	return typeof item.id === "string" && typeof item.at === "string" && ACTIONS.has(item.action) && (item.entityType === "task" || item.entityType === "employee") && typeof item.entityId === "string" && typeof item.entityName === "string" && (item.field === null || typeof item.field === "string") && (item.oldValue === null || typeof item.oldValue === "string") && (item.newValue === null || typeof item.newValue === "string") && typeof item.summary === "string";
}
function isSettings(value) {
	if (!value || typeof value !== "object") return false;
	const item = value;
	return typeof item.organizationName === "string" && typeof item.currentUserName === "string" && (item.dateFormat === "dmy" || item.dateFormat === "iso" || item.dateFormat === "long");
}
function isPersisted(value) {
	if (!value || typeof value !== "object") return false;
	const item = value;
	return item.version === 1 && item.initialized === true && Array.isArray(item.employees) && item.employees.every(isEmployee) && Array.isArray(item.tasks) && item.tasks.every(isTask) && Array.isArray(item.history) && item.history.every(isHistory) && isSettings(item.settings) && typeof item.nextTaskNumber === "number" && typeof item.nextEmployeeNumber === "number";
}
function loadState() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return { status: "empty" };
		const parsed = JSON.parse(raw);
		if (!isPersisted(parsed)) return { status: "error" };
		return {
			status: "ok",
			data: parsed
		};
	} catch {
		return { status: "error" };
	}
}
function saveState(data) {
	try {
		const json = JSON.stringify(data);
		localStorage.setItem(STORAGE_KEY, json);
		if (localStorage.getItem("kontrol-workspace-v1") !== json) return "Не удалось подтвердить сохранение данных.";
		return null;
	} catch {
		return "Не удалось сохранить данные в браузере. Изменения могут пропасть после обновления страницы.";
	}
}
var EMPTY_SETTINGS = {
	organizationName: "ООО «НордСервис»",
	currentUserName: "Анна Соколова",
	dateFormat: "dmy"
};
var bootStarted = false;
var historySeq = 0;
function historyId() {
	historySeq += 1;
	return `h-${Date.now().toString(36)}-${historySeq}`;
}
function quote(value) {
	return `«${value}»`;
}
function blank(value) {
	return value.trim() ? value.trim() : "—";
}
function validateTask(input, employees, previousAssigneeId) {
	const errors = {};
	if (!input.title.trim()) errors.title = "Укажите название задачи.";
	const knownAssignee = employees.some((employee) => employee.id === input.assigneeId);
	const keptAssignee = Boolean(previousAssigneeId) && input.assigneeId === previousAssigneeId;
	if (!input.assigneeId || !knownAssignee && !keptAssignee) errors.assigneeId = "Выберите ответственного.";
	if (!input.dueDate || !/^\d{4}-\d{2}-\d{2}$/.test(input.dueDate)) errors.dueDate = "Укажите корректный срок исполнения.";
	else {
		const [year, month, day] = input.dueDate.split("-").map(Number);
		const date = new Date(year || 0, (month || 1) - 1, day || 1);
		if (date.getFullYear() !== year || date.getMonth() !== (month || 1) - 1 || date.getDate() !== day) errors.dueDate = "Укажите корректный срок исполнения.";
	}
	return Object.keys(errors).length ? errors : null;
}
function validateEmployee(input) {
	const errors = {};
	if (!input.name.trim()) errors.name = "Укажите имя сотрудника.";
	if (!input.position.trim()) errors.position = "Укажите должность.";
	return Object.keys(errors).length ? errors : null;
}
var useKontrol = create((set, get) => {
	const apply = (data, dialog) => {
		const storageError = saveState(data);
		set({
			...data,
			storageError,
			...dialog ? { dialog } : {}
		});
	};
	const employeeName = (id) => get().employees.find((employee) => employee.id === id)?.name ?? "Не назначен";
	const makeEntry = (partial) => ({
		id: historyId(),
		at: partial.at ?? (/* @__PURE__ */ new Date()).toISOString(),
		action: partial.action,
		entityType: partial.entityType,
		entityId: partial.entityId,
		entityName: partial.entityName,
		field: partial.field,
		oldValue: partial.oldValue,
		newValue: partial.newValue,
		summary: partial.summary
	});
	return {
		version: 1,
		initialized: true,
		employees: [],
		tasks: [],
		history: [],
		settings: EMPTY_SETTINGS,
		nextTaskNumber: 1001,
		nextEmployeeNumber: 1,
		booted: false,
		storageError: null,
		dialog: { type: "none" },
		boot: () => {
			if (bootStarted || typeof window === "undefined") return;
			bootStarted = true;
			try {
				const loaded = loadState();
				if (loaded.status === "ok") {
					set({
						...loaded.data,
						booted: true,
						storageError: null,
						dialog: { type: "none" }
					});
					return;
				}
				const demo = buildDemo();
				const storageError = saveState(demo);
				set({
					...demo,
					booted: true,
					dialog: { type: "none" },
					storageError: loaded.status === "error" ? storageError ?? "Сохранённые данные повреждены или недоступны. Загружен демонстрационный набор." : storageError
				});
			} catch {
				set({
					...buildDemo(),
					booted: true,
					dialog: { type: "none" },
					storageError: "Не удалось прочитать сохранённые данные. Показан демонстрационный набор."
				});
			}
		},
		openDialog: (dialog) => set({ dialog }),
		closeDialog: () => set({ dialog: { type: "none" } }),
		dismissStorageError: () => set({ storageError: null }),
		createTask: (input) => {
			const state = get();
			const errors = validateTask(input, state.employees);
			if (errors) return {
				ok: false,
				errors
			};
			const assignee = state.employees.find((employee) => employee.id === input.assigneeId);
			const now = (/* @__PURE__ */ new Date()).toISOString();
			const task = {
				id: `task-${state.nextTaskNumber}`,
				number: state.nextTaskNumber,
				title: input.title.trim(),
				description: input.description.trim(),
				assigneeId: input.assigneeId,
				assigneeFallback: assignee?.name ?? "",
				createdAt: now,
				dueDate: input.dueDate,
				priority: input.priority,
				status: input.status,
				comment: input.comment.trim(),
				completedAt: input.status === "done" ? now : null
			};
			const entry = makeEntry({
				action: "task_create",
				entityType: "task",
				entityId: task.id,
				entityName: task.title,
				field: null,
				oldValue: null,
				newValue: null,
				summary: `${quote(task.title)} — задача создана`
			});
			apply({
				...snapshot(state),
				tasks: [task, ...state.tasks],
				history: [entry, ...state.history],
				nextTaskNumber: state.nextTaskNumber + 1
			});
			return {
				ok: true,
				id: task.id
			};
		},
		updateTask: (id, input) => {
			const state = get();
			const current = state.tasks.find((task) => task.id === id);
			if (!current) return {
				ok: false,
				errors: { title: "Задача не найдена." }
			};
			const errors = validateTask(input, state.employees, current.assigneeId);
			if (errors) return {
				ok: false,
				errors
			};
			const assignee = state.employees.find((employee) => employee.id === input.assigneeId);
			const next = {
				...current,
				title: input.title.trim(),
				description: input.description.trim(),
				assigneeId: input.assigneeId,
				assigneeFallback: assignee?.name ?? current.assigneeFallback,
				dueDate: input.dueDate,
				priority: input.priority,
				status: input.status,
				comment: input.comment.trim(),
				completedAt: input.status === "done" ? current.status === "done" && current.completedAt ? current.completedAt : (/* @__PURE__ */ new Date()).toISOString() : null
			};
			const events = [];
			const name = next.title;
			if (current.status !== next.status) events.push(makeEntry({
				action: "task_status",
				entityType: "task",
				entityId: current.id,
				entityName: name,
				field: "Статус",
				oldValue: statusLabel(current.status),
				newValue: statusLabel(next.status),
				summary: `${quote(name)} — статус изменён с ${quote(statusLabel(current.status))} на ${quote(statusLabel(next.status))}`
			}));
			if (current.dueDate !== next.dueDate) {
				const format = state.settings.dateFormat;
				const oldValue = formatDate(current.dueDate, format);
				const newValue = formatDate(next.dueDate, format);
				events.push(makeEntry({
					action: "task_due",
					entityType: "task",
					entityId: current.id,
					entityName: name,
					field: "Срок исполнения",
					oldValue,
					newValue,
					summary: `${quote(name)} — срок изменён с ${quote(oldValue)} на ${quote(newValue)}`
				}));
			}
			const fields = [];
			if (current.title !== next.title) fields.push([
				"Название",
				current.title,
				next.title
			]);
			if (current.description !== next.description) fields.push([
				"Описание",
				blank(current.description),
				blank(next.description)
			]);
			if (current.assigneeId !== next.assigneeId) fields.push([
				"Ответственный",
				employeeName(current.assigneeId),
				assignee?.name ?? "Не назначен"
			]);
			if (current.priority !== next.priority) fields.push([
				"Приоритет",
				priorityLabel(current.priority),
				priorityLabel(next.priority)
			]);
			if (current.comment !== next.comment) fields.push([
				"Комментарий",
				blank(current.comment),
				blank(next.comment)
			]);
			for (const [field, oldValue, newValue] of fields) events.push(makeEntry({
				action: "task_edit",
				entityType: "task",
				entityId: current.id,
				entityName: name,
				field,
				oldValue,
				newValue,
				summary: `${quote(name)} — изменено поле ${quote(field)}: ${quote(oldValue)} → ${quote(newValue)}`
			}));
			if (events.length === 0) return { ok: true };
			apply({
				...snapshot(get()),
				tasks: state.tasks.map((task) => task.id === id ? next : task),
				history: [...events.reverse(), ...state.history]
			});
			return { ok: true };
		},
		setTaskStatus: (id, status) => {
			const task = get().tasks.find((item) => item.id === id);
			if (!task || task.status === status) return;
			get().updateTask(id, {
				title: task.title,
				description: task.description,
				assigneeId: task.assigneeId,
				dueDate: task.dueDate,
				priority: task.priority,
				status,
				comment: task.comment
			});
		},
		deleteTask: (id) => {
			const state = get();
			const task = state.tasks.find((item) => item.id === id);
			if (!task) {
				set({ dialog: { type: "none" } });
				return;
			}
			const entry = makeEntry({
				action: "task_delete",
				entityType: "task",
				entityId: task.id,
				entityName: task.title,
				field: null,
				oldValue: null,
				newValue: null,
				summary: `${quote(task.title)} — задача удалена`
			});
			apply({
				...snapshot(state),
				tasks: state.tasks.filter((item) => item.id !== id),
				history: [entry, ...state.history]
			}, { type: "none" });
		},
		createEmployee: (input) => {
			const state = get();
			const errors = validateEmployee(input);
			if (errors) return {
				ok: false,
				errors
			};
			const employee = {
				id: `emp-${state.nextEmployeeNumber}`,
				name: input.name.trim(),
				position: input.position.trim()
			};
			const entry = makeEntry({
				action: "employee_create",
				entityType: "employee",
				entityId: employee.id,
				entityName: employee.name,
				field: null,
				oldValue: null,
				newValue: null,
				summary: `${employee.name} — сотрудник добавлен`
			});
			apply({
				...snapshot(state),
				employees: [...state.employees, employee],
				history: [entry, ...state.history],
				nextEmployeeNumber: state.nextEmployeeNumber + 1
			});
			return {
				ok: true,
				id: employee.id
			};
		},
		updateEmployee: (id, input) => {
			const state = get();
			const current = state.employees.find((employee) => employee.id === id);
			if (!current) return {
				ok: false,
				errors: { name: "Сотрудник не найден." }
			};
			const errors = validateEmployee(input);
			if (errors) return {
				ok: false,
				errors
			};
			const next = {
				...current,
				name: input.name.trim(),
				position: input.position.trim()
			};
			const events = [];
			if (current.name !== next.name) events.push(makeEntry({
				action: "employee_edit",
				entityType: "employee",
				entityId: id,
				entityName: next.name,
				field: "Имя",
				oldValue: current.name,
				newValue: next.name,
				summary: `${next.name} — изменено поле «Имя»: ${quote(current.name)} → ${quote(next.name)}`
			}));
			if (current.position !== next.position) events.push(makeEntry({
				action: "employee_edit",
				entityType: "employee",
				entityId: id,
				entityName: next.name,
				field: "Должность",
				oldValue: current.position,
				newValue: next.position,
				summary: `${next.name} — изменено поле «Должность»: ${quote(current.position)} → ${quote(next.position)}`
			}));
			if (events.length === 0) return { ok: true };
			apply({
				...snapshot(state),
				employees: state.employees.map((employee) => employee.id === id ? next : employee),
				tasks: state.tasks.map((task) => task.assigneeId === id ? {
					...task,
					assigneeFallback: next.name
				} : task),
				history: [...events.reverse(), ...state.history]
			});
			return { ok: true };
		},
		deleteEmployee: (id) => {
			const state = get();
			const employee = state.employees.find((item) => item.id === id);
			if (!employee) return {
				ok: false,
				count: 0
			};
			const count = state.tasks.filter((task) => task.assigneeId === id && task.status !== "done").length;
			if (count > 0) return {
				ok: false,
				count
			};
			const entry = makeEntry({
				action: "employee_delete",
				entityType: "employee",
				entityId: id,
				entityName: employee.name,
				field: null,
				oldValue: null,
				newValue: null,
				summary: `${employee.name} — сотрудник удалён`
			});
			apply({
				...snapshot(state),
				employees: state.employees.filter((item) => item.id !== id),
				tasks: state.tasks.map((task) => task.assigneeId === id ? {
					...task,
					assigneeFallback: employee.name
				} : task),
				history: [entry, ...state.history]
			}, { type: "none" });
			return { ok: true };
		},
		updateSettings: (patch) => {
			const next = {
				...get().settings,
				...patch
			};
			const organizationName = next.organizationName.trim();
			const currentUserName = next.currentUserName.trim();
			if (!organizationName) return "Укажите название организации.";
			if (!currentUserName) return "Укажите имя пользователя.";
			if (next.dateFormat !== "dmy" && next.dateFormat !== "iso" && next.dateFormat !== "long") return "Выберите формат даты.";
			apply({
				...snapshot(get()),
				settings: {
					organizationName,
					currentUserName,
					dateFormat: next.dateFormat
				}
			});
			return null;
		},
		restoreDemo: () => {
			apply(buildDemo(), { type: "none" });
		},
		resetAll: () => {
			const state = get();
			apply({
				version: 1,
				initialized: true,
				employees: [],
				tasks: [],
				history: [],
				settings: state.settings,
				nextTaskNumber: 1001,
				nextEmployeeNumber: 1
			}, { type: "none" });
		}
	};
});
function snapshot(state) {
	return {
		version: 1,
		initialized: true,
		employees: state.employees,
		tasks: state.tasks,
		history: state.history,
		settings: state.settings,
		nextTaskNumber: state.nextTaskNumber,
		nextEmployeeNumber: state.nextEmployeeNumber
	};
}
function assigneeName(task, employees) {
	return employees.find((employee) => employee.id === task.assigneeId)?.name ?? (task.assigneeFallback || "Не назначен");
}
function employeeWorkload(tasks, employeeId, today) {
	const own = tasks.filter((task) => task.assigneeId === employeeId);
	return {
		total: own.length,
		done: own.filter((task) => task.status === "done").length,
		active: own.filter((task) => task.status !== "done").length,
		overdue: own.filter((task) => task.status !== "done" && task.dueDate < today).length
	};
}
function filtersActive(filters) {
	return Boolean(filters.q.trim() || filters.status || filters.assignee || filters.priority || filters.due);
}
function filterTasks(tasks, filters, today) {
	const query = filters.q.trim().toLocaleLowerCase("ru");
	return tasks.filter((task) => {
		if (query && !task.title.toLocaleLowerCase("ru").includes(query)) return false;
		if (filters.status && task.status !== filters.status) return false;
		if (filters.assignee && task.assigneeId !== filters.assignee) return false;
		if (filters.priority && task.priority !== filters.priority) return false;
		if (filters.due && dueGroup(task.dueDate, task.status, today) !== filters.due) return false;
		return true;
	});
}
function sortTasks(tasks, key, dir) {
	const sign = dir === "asc" ? 1 : -1;
	return [...tasks].sort((a, b) => {
		let result = 0;
		if (key === "due") result = a.dueDate.localeCompare(b.dueDate);
		else if (key === "created") result = a.createdAt.localeCompare(b.createdAt);
		else result = priorityRank(a.priority) - priorityRank(b.priority);
		if (result === 0) result = a.number - b.number;
		return result * sign;
	});
}
function buildReport(tasks, employees, preset, customFrom, customTo, today) {
	const range = periodRange(preset, customFrom, customTo, today);
	if (!range) return {
		range: null,
		created: [],
		completed: [],
		unfinished: 0,
		overdue: 0,
		percent: null,
		byStatus: [],
		byPriority: [],
		load: [],
		exportTasks: [],
		empty: true
	};
	const created = tasks.filter((task) => inRange(localDateOfInstant(task.createdAt), range.from, range.to));
	const completed = tasks.filter((task) => task.completedAt && inRange(localDateOfInstant(task.completedAt), range.from, range.to));
	const unfinished = created.filter((task) => task.status !== "done").length;
	const overdue = created.filter((task) => task.status !== "done" && task.dueDate < today).length;
	const doneAmong = created.filter((task) => task.status === "done").length;
	const percent = created.length === 0 ? null : Math.round(doneAmong / created.length * 100);
	const byStatus = STATUS_ORDER.map((status) => ({
		name: statusLabel(status),
		value: created.filter((task) => task.status === status).length,
		fill: STATUS_COLOR[status]
	}));
	const byPriority = PRIORITY_ORDER.map((priority) => ({
		name: priorityLabel(priority),
		value: created.filter((task) => task.priority === priority).length,
		fill: PRIORITY_COLOR[priority]
	}));
	const buckets = /* @__PURE__ */ new Map();
	for (const task of created) {
		const name = employees.find((item) => item.id === task.assigneeId)?.name ?? (task.assigneeFallback || "Не назначен");
		const current = buckets.get(task.assigneeId);
		buckets.set(task.assigneeId, {
			id: task.assigneeId,
			name,
			count: (current?.count ?? 0) + 1
		});
	}
	const load = [...buckets.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "ru"));
	const seen = /* @__PURE__ */ new Set();
	const exportTasks = [];
	for (const task of [...created, ...completed]) {
		if (seen.has(task.id)) continue;
		seen.add(task.id);
		exportTasks.push(task);
	}
	exportTasks.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.number - b.number);
	return {
		range,
		created,
		completed,
		unfinished,
		overdue,
		percent,
		byStatus,
		byPriority,
		load,
		exportTasks,
		empty: created.length === 0 && completed.length === 0
	};
}
function historyFiltersActive(filters) {
	return Boolean(filters.q.trim() || filters.action || filters.preset !== "all");
}
function filterHistory(entries, filters, today) {
	const query = filters.q.trim().toLocaleLowerCase("ru");
	let range = null;
	if (filters.preset !== "all") {
		range = periodRange(filters.preset, filters.from, filters.to, today);
		if (!range) return {
			rows: [],
			invalidPeriod: true
		};
	}
	return {
		rows: entries.filter((entry) => {
			if (filters.action && entry.action !== filters.action) return false;
			if (range && !inRange(localDateOfInstant(entry.at), range.from, range.to)) return false;
			if (!query) return true;
			return [
				entry.summary,
				entry.entityName,
				entry.oldValue ?? "",
				entry.newValue ?? "",
				entry.field ?? ""
			].join(" ").toLocaleLowerCase("ru").includes(query);
		}),
		invalidPeriod: false
	};
}
function isStatus(value) {
	return STATUS_ORDER.includes(value);
}
var fieldClass = "h-11 w-full min-w-0 rounded-lg border border-line bg-surface px-3 text-sm text-ink transition-colors hover:border-primary/35";
var STAT_TONE = {
	primary: {
		chip: "bg-primary-soft text-primary",
		bar: "bg-primary",
		value: "text-primary"
	},
	teal: {
		chip: "bg-done-soft text-done",
		bar: "bg-teal",
		value: "text-done"
	},
	violet: {
		chip: "bg-violet-soft text-violet-ink",
		bar: "bg-violet",
		value: "text-violet-ink"
	},
	orange: {
		chip: "bg-soon-soft text-soon",
		bar: "bg-orange",
		value: "text-soon"
	},
	coral: {
		chip: "bg-late-soft text-late",
		bar: "bg-coral",
		value: "text-late"
	},
	calm: {
		chip: "bg-calm-soft text-calm",
		bar: "bg-calm",
		value: "text-ink"
	}
};
function Button({ variant = "primary", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: clsx("inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50", variant === "primary" && "bg-primary text-on-primary shadow-primary hover:bg-primary/90", variant === "secondary" && "border border-line bg-surface text-ink hover:border-primary/40 hover:bg-primary-soft", variant === "ghost" && "bg-transparent text-ink hover:bg-primary-soft", variant === "danger" && "bg-late text-on-primary hover:bg-late/90", className),
		...props
	});
}
function StatCard({ label, value, hint, icon: Icon, tone = "primary", progress }) {
	const palette = STAT_TONE[tone];
	const width = typeof progress === "number" ? Math.max(0, Math.min(100, progress)) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "relative overflow-hidden rounded-xl bg-surface p-4 shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: clsx("absolute inset-y-3 left-0 w-1 rounded-r-full", palette.bar),
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-3 pl-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-muted",
					children: label
				}), Icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: clsx("grid size-9 shrink-0 place-items-center rounded-lg", palette.chip),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "size-4",
						"aria-hidden": "true"
					})
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: clsx("mt-3 pl-2 text-3xl font-bold tracking-tight tabular-nums", palette.value),
				children: value
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 pl-2 text-xs text-muted",
				children: hint
			}) : null,
			width !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 ml-2 h-1.5 overflow-hidden rounded-full bg-canvas",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: clsx("h-full rounded-full", palette.bar),
					style: { width: `${width}%` }
				})
			}) : null
		]
	});
}
function TextField({ label, value, onChange, error, type = "text", required, multiline }) {
	const id = (0, import_react.useId)();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			htmlFor: id,
			className: "mb-1.5 block text-sm font-medium text-ink",
			children: [label, required ? " *" : ""]
		}),
		multiline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
			id,
			value,
			onChange: (event) => onChange(event.target.value),
			"aria-invalid": Boolean(error),
			"aria-describedby": error ? `${id}-error` : void 0,
			rows: 4,
			className: "min-h-28 w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink transition-colors hover:border-primary/35"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id,
			type,
			value,
			onChange: (event) => onChange(event.target.value),
			"aria-invalid": Boolean(error),
			"aria-describedby": error ? `${id}-error` : void 0,
			className: fieldClass
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			id: `${id}-error`,
			className: "mt-1 text-sm text-late",
			children: error
		}) : null
	] });
}
function SelectField({ label, value, onChange, error, required, children }) {
	const id = (0, import_react.useId)();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			htmlFor: id,
			className: "mb-1.5 block text-sm font-medium text-ink",
			children: [label, required ? " *" : ""]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
			id,
			value,
			onChange: (event) => onChange(event.target.value),
			"aria-invalid": Boolean(error),
			"aria-describedby": error ? `${id}-error` : void 0,
			className: fieldClass,
			children
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			id: `${id}-error`,
			className: "mt-1 text-sm text-late",
			children: error
		}) : null
	] });
}
function FilterSelect(props) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
		...props,
		className: clsx(fieldClass, props.className)
	});
}
function Modal({ title, description, onClose, children, tone = "default" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (open) => {
			if (!open) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-40 bg-navy/55 backdrop-blur-sm" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:items-center",
			onClick: (event) => {
				if (event.target === event.currentTarget) onClose();
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "my-auto w-full max-w-lg rounded-2xl bg-surface p-5 shadow-pop sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [
						tone === "danger" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 shrink-0 place-items-center rounded-xl bg-late-soft text-late",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-5" })
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								className: "text-lg font-semibold tracking-tight text-ink",
								children: title
							}), description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
								className: "mt-1 text-sm text-pretty text-muted",
								children: description
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
								className: "sr-only",
								children: title
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
							className: "inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-canvas hover:text-ink",
							"aria-label": "Закрыть",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "size-5",
								"aria-hidden": "true"
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5",
					children
				})]
			})
		})] })
	});
}
function EmptyState({ title, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-surface px-5 py-12 text-center shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mx-auto grid size-12 place-items-center rounded-2xl bg-primary-soft text-primary",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, { className: "size-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 font-semibold text-ink",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-1 max-w-md text-sm text-pretty text-muted",
				children: text
			})
		]
	});
}
function Pill({ className, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: clsx("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "size-1.5 rounded-full bg-current",
			"aria-hidden": "true"
		}), children]
	});
}
function StatusBadge({ status }) {
	const tone = {
		new: "bg-violet-soft text-violet-ink",
		progress: "bg-primary-soft text-primary",
		review: "bg-soon-soft text-soon",
		done: "bg-done-soft text-done"
	}[status];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		className: tone,
		children: statusLabel(status)
	});
}
function PriorityBadge({ priority }) {
	const tone = {
		low: "bg-calm-soft text-calm",
		medium: "bg-soon-soft text-soon",
		high: "bg-late-soft text-late"
	}[priority];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pill, {
		className: tone,
		children: priorityLabel(priority)
	});
}
function FilterNote({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "inline-flex min-h-8 items-center rounded-full bg-surface px-3 text-sm font-medium text-muted shadow-card",
		role: "status",
		children
	});
}
function dueTextClass(dueDate, status, today) {
	if (isOverdue(dueDate, status, today)) return "font-semibold text-late";
	const group = dueGroup(dueDate, status, today);
	if (group === "today") return "font-semibold text-soon";
	if (group === "soon") return "font-semibold text-primary";
	return "text-muted";
}
function TaskLine({ task, employees, today, dateFormat, onOpen }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onOpen,
		className: "flex w-full flex-col gap-2 rounded-lg px-2 py-3 text-left transition-colors hover:bg-canvas sm:flex-row sm:items-center sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-xs font-semibold tracking-wide text-muted",
					children: taskCode(task.number)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 block break-words font-semibold text-ink",
					children: task.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 block truncate text-sm text-muted",
					children: assigneeName(task, employees)
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex shrink-0 flex-wrap items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: clsx("text-sm tabular-nums", dueTextClass(task.dueDate, task.status, today)),
					children: formatDate(task.dueDate, dateFormat)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriorityBadge, { priority: task.priority }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: task.status })
			]
		})]
	});
}
var STATUS_ON = {
	new: "bg-violet-soft text-violet-ink ring-2 ring-violet",
	progress: "bg-primary text-on-primary shadow-primary",
	review: "bg-soon-soft text-soon ring-2 ring-orange",
	done: "bg-done-soft text-done ring-2 ring-teal"
};
function DialogHost() {
	const dialog = useKontrol((state) => state.dialog);
	if (dialog.type === "task-view") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskView, { taskId: dialog.taskId });
	if (dialog.type === "task-form" && dialog.mode === "create") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskForm, { mode: "create" });
	if (dialog.type === "task-form" && dialog.mode === "edit") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskForm, {
		mode: "edit",
		taskId: dialog.taskId
	});
	if (dialog.type === "employee-view") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmployeeView, { employeeId: dialog.employeeId });
	if (dialog.type === "employee-form" && dialog.mode === "create") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmployeeForm, { mode: "create" });
	if (dialog.type === "employee-form" && dialog.mode === "edit") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmployeeForm, {
		mode: "edit",
		employeeId: dialog.employeeId
	});
	if (dialog.type === "confirm-delete-task") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteTask, { taskId: dialog.taskId });
	if (dialog.type === "confirm-delete-employee") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDeleteEmployee, { employeeId: dialog.employeeId });
	if (dialog.type === "blocked-employee") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlockedEmployee, {
		employeeId: dialog.employeeId,
		count: dialog.count
	});
	if (dialog.type === "confirm-restore") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmRestore, {});
	if (dialog.type === "confirm-reset") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmReset, {});
	return null;
}
function TaskView({ taskId }) {
	const task = useKontrol((state) => state.tasks.find((item) => item.id === taskId));
	const employees = useKontrol((state) => state.employees);
	const dateFormat = useKontrol((state) => state.settings.dateFormat);
	const closeDialog = useKontrol((state) => state.closeDialog);
	const openDialog = useKontrol((state) => state.openDialog);
	const setTaskStatus = useKontrol((state) => state.setTaskStatus);
	const today = todayISO();
	(0, import_react.useEffect)(() => {
		if (!task) closeDialog();
	}, [task, closeDialog]);
	if (!task) return null;
	const assignee = employees.find((employee) => employee.id === task.assigneeId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: task.title,
		description: `Карточка ${taskCode(task.number)}`,
		onClose: closeDialog,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "grid gap-3 rounded-xl bg-canvas p-3 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "ID",
						value: taskCode(task.number)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "Ответственный",
						value: assigneeName(task, employees)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "Дата создания",
						value: formatDateTime(task.createdAt, dateFormat)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "Срок исполнения",
						value: formatDate(task.dueDate, dateFormat)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "Приоритет"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriorityBadge, { priority: task.priority })
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "Статус"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: task.status })
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-muted",
							children: "Описание"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-sm text-pretty whitespace-pre-wrap text-ink",
							children: task.description || "—"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-muted",
							children: "Комментарий"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1 text-sm text-pretty whitespace-pre-wrap text-ink",
							children: task.comment || "—"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-sm font-medium text-ink",
					children: "Изменить статус"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
					children: STATUS_ORDER.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setTaskStatus(task.id, status),
						className: clsx("h-11 rounded-lg px-2 text-sm font-semibold", task.status === status ? STATUS_ON[status] : "bg-canvas text-ink hover:bg-primary-soft"),
						children: statusLabel(status)
					}, status))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => openDialog({
							type: "task-form",
							mode: "edit",
							taskId: task.id
						}),
						children: "Редактировать"
					}),
					assignee ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: () => openDialog({
							type: "employee-view",
							employeeId: assignee.id
						}),
						children: "Сотрудник"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "danger",
						onClick: () => openDialog({
							type: "confirm-delete-task",
							taskId: task.id
						}),
						children: "Удалить"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-xs text-muted",
				children: [
					"Сегодняшняя дата для контроля сроков: ",
					formatDate(today, dateFormat),
					"."
				]
			})
		]
	});
}
function Info({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs text-muted",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-1 text-sm font-medium text-ink",
		children: value
	})] });
}
function TaskForm({ mode, taskId }) {
	const employees = useKontrol((state) => state.employees);
	const task = useKontrol((state) => state.tasks.find((item) => item.id === taskId));
	const closeDialog = useKontrol((state) => state.closeDialog);
	const openDialog = useKontrol((state) => state.openDialog);
	const createTask = useKontrol((state) => state.createTask);
	const updateTask = useKontrol((state) => state.updateTask);
	const [title, setTitle] = (0, import_react.useState)(task?.title ?? "");
	const [description, setDescription] = (0, import_react.useState)(task?.description ?? "");
	const [assigneeId, setAssigneeId] = (0, import_react.useState)(task?.assigneeId ?? "");
	const [dueDate, setDueDate] = (0, import_react.useState)(task?.dueDate ?? todayISO());
	const [priority, setPriority] = (0, import_react.useState)(task?.priority ?? "medium");
	const [status, setStatus] = (0, import_react.useState)(task?.status ?? "new");
	const [comment, setComment] = (0, import_react.useState)(task?.comment ?? "");
	const [errors, setErrors] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		if (mode === "edit" && taskId && !task) closeDialog();
	}, [
		mode,
		taskId,
		task,
		closeDialog
	]);
	const submit = () => {
		const input = {
			title,
			description,
			assigneeId,
			dueDate,
			priority,
			status,
			comment
		};
		if (mode === "create") {
			const result = createTask(input);
			if (!result.ok) {
				setErrors(result.errors);
				return;
			}
			openDialog({
				type: "task-view",
				taskId: result.id
			});
			return;
		}
		if (!task) return;
		const result = updateTask(task.id, input);
		if (!result.ok) {
			setErrors(result.errors);
			return;
		}
		openDialog({
			type: "task-view",
			taskId: task.id
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: mode === "create" ? "Новая задача" : "Редактирование задачи",
		description: "Название, ответственный и срок исполнения обязательны.",
		onClose: closeDialog,
		children: employees.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-pretty text-ink",
			children: "Сначала добавьте сотрудника: задачу нельзя создать без ответственного."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => openDialog({
					type: "employee-form",
					mode: "create"
				}),
				children: "Добавить сотрудника"
			})
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-3",
			onSubmit: (event) => {
				event.preventDefault();
				submit();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "Название",
					value: title,
					onChange: setTitle,
					error: errors.title,
					required: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "Описание",
					value: description,
					onChange: setDescription,
					multiline: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectField, {
					label: "Ответственный",
					value: assigneeId,
					onChange: setAssigneeId,
					error: errors.assigneeId,
					required: true,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "Выберите сотрудника"
					}), employees.map((employee) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: employee.id,
						children: employee.name
					}, employee.id))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "Срок исполнения",
					type: "date",
					value: dueDate,
					onChange: setDueDate,
					error: errors.dueDate,
					required: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
						label: "Приоритет",
						value: priority,
						onChange: (value) => setPriority(value),
						children: PRIORITY_ORDER.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item,
							children: priorityLabel(item)
						}, item))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
						label: "Статус",
						value: status,
						onChange: (value) => setStatus(value),
						children: STATUS_ORDER.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: item,
							children: statusLabel(item)
						}, item))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "Комментарий",
					value: comment,
					onChange: setComment,
					multiline: true
				}),
				mode === "edit" && task ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [
						"Создана: ",
						formatDateTime(task.createdAt, useKontrol.getState().settings.dateFormat),
						". Дата создания не меняется."
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: mode === "create" ? "Создать задачу" : "Сохранить"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: closeDialog,
						children: "Отмена"
					})]
				})
			]
		})
	});
}
function EmployeeView({ employeeId }) {
	const employee = useKontrol((state) => state.employees.find((item) => item.id === employeeId));
	const tasks = useKontrol((state) => state.tasks);
	const employees = useKontrol((state) => state.employees);
	const dateFormat = useKontrol((state) => state.settings.dateFormat);
	const closeDialog = useKontrol((state) => state.closeDialog);
	const openDialog = useKontrol((state) => state.openDialog);
	const today = todayISO();
	(0, import_react.useEffect)(() => {
		if (!employee) closeDialog();
	}, [employee, closeDialog]);
	if (!employee) return null;
	const stats = employeeWorkload(tasks, employee.id, today);
	const own = tasks.filter((task) => task.assigneeId === employee.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: employee.name,
		description: employee.position,
		onClose: closeDialog,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "grid grid-cols-2 gap-3 rounded-xl bg-canvas p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "Всего задач",
						value: String(stats.total)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "Выполнено",
						value: String(stats.done)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "В работе",
						value: String(stats.active)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "Просрочено",
						value: String(stats.overdue)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium text-ink",
					children: "Назначенные задачи"
				}), own.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted",
					children: "Задач нет."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-1 divide-y divide-line",
					children: own.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TaskLine, {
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
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => openDialog({
						type: "employee-form",
						mode: "edit",
						employeeId: employee.id
					}),
					children: "Редактировать"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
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
				})]
			})
		]
	});
}
function EmployeeForm({ mode, employeeId }) {
	const employee = useKontrol((state) => state.employees.find((item) => item.id === employeeId));
	const closeDialog = useKontrol((state) => state.closeDialog);
	const openDialog = useKontrol((state) => state.openDialog);
	const createEmployee = useKontrol((state) => state.createEmployee);
	const updateEmployee = useKontrol((state) => state.updateEmployee);
	const [name, setName] = (0, import_react.useState)(employee?.name ?? "");
	const [position, setPosition] = (0, import_react.useState)(employee?.position ?? "");
	const [errors, setErrors] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		if (mode === "edit" && employeeId && !employee) closeDialog();
	}, [
		mode,
		employeeId,
		employee,
		closeDialog
	]);
	const submit = () => {
		const input = {
			name,
			position
		};
		if (mode === "create") {
			const result = createEmployee(input);
			if (!result.ok) {
				setErrors(result.errors);
				return;
			}
			openDialog({
				type: "employee-view",
				employeeId: result.id
			});
			return;
		}
		if (!employee) return;
		const result = updateEmployee(employee.id, input);
		if (!result.ok) {
			setErrors(result.errors);
			return;
		}
		openDialog({
			type: "employee-view",
			employeeId: employee.id
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: mode === "create" ? "Новый сотрудник" : "Редактирование сотрудника",
		description: "Имя и должность обязательны.",
		onClose: closeDialog,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-3",
			onSubmit: (event) => {
				event.preventDefault();
				submit();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "Имя",
					value: name,
					onChange: setName,
					error: errors.name,
					required: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
					label: "Должность",
					value: position,
					onChange: setPosition,
					error: errors.position,
					required: true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: mode === "create" ? "Добавить" : "Сохранить"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: closeDialog,
						children: "Отмена"
					})]
				})
			]
		})
	});
}
function ConfirmDeleteTask({ taskId }) {
	const task = useKontrol((state) => state.tasks.find((item) => item.id === taskId));
	const closeDialog = useKontrol((state) => state.closeDialog);
	const deleteTask = useKontrol((state) => state.deleteTask);
	const openDialog = useKontrol((state) => state.openDialog);
	if (!task) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: "Удалить задачу?",
		description: `«${task.title}» будет удалена. Запись останется в истории изменений.`,
		onClose: closeDialog,
		tone: "danger",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "danger",
				onClick: () => deleteTask(task.id),
				children: "Удалить"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "secondary",
				onClick: () => openDialog({
					type: "task-view",
					taskId: task.id
				}),
				children: "Отмена"
			})]
		})
	});
}
function ConfirmDeleteEmployee({ employeeId }) {
	const employee = useKontrol((state) => state.employees.find((item) => item.id === employeeId));
	const closeDialog = useKontrol((state) => state.closeDialog);
	const deleteEmployee = useKontrol((state) => state.deleteEmployee);
	const openDialog = useKontrol((state) => state.openDialog);
	if (!employee) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: "Удалить сотрудника?",
		description: `${employee.name} будет удалён из справочника. Незавершённых задач нет. Выполненные задачи сохранятся, имя останется в истории.`,
		onClose: closeDialog,
		tone: "danger",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "danger",
				onClick: () => {
					const result = deleteEmployee(employee.id);
					if (!result.ok) openDialog({
						type: "blocked-employee",
						employeeId: employee.id,
						count: result.count
					});
				},
				children: "Удалить"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "secondary",
				onClick: () => openDialog({
					type: "employee-view",
					employeeId: employee.id
				}),
				children: "Отмена"
			})]
		})
	});
}
function BlockedEmployee({ employeeId, count }) {
	const employee = useKontrol((state) => state.employees.find((item) => item.id === employeeId));
	const closeDialog = useKontrol((state) => state.closeDialog);
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: "Нельзя удалить сотрудника",
		description: employee ? `За ${employee.name} закреплены незавершённые задачи (${count}). Сначала переназначьте их другим сотрудникам.` : "За сотрудником закреплены незавершённые задачи. Сначала переназначьте их.",
		onClose: closeDialog,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => {
					closeDialog();
					navigate({
						to: "/tasks",
						search: {
							q: "",
							status: "",
							assignee: employeeId,
							priority: "",
							due: ""
						}
					});
				},
				children: "К задачам сотрудника"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "secondary",
				onClick: closeDialog,
				children: "Закрыть"
			})]
		})
	});
}
function ConfirmRestore() {
	const closeDialog = useKontrol((state) => state.closeDialog);
	const restoreDemo = useKontrol((state) => state.restoreDemo);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: "Восстановить демонстрационные данные?",
		description: "Текущие задачи, сотрудники, история и настройки организации будут заменены исходным тестовым набором.",
		onClose: closeDialog,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: () => restoreDemo(),
				children: "Восстановить"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "secondary",
				onClick: closeDialog,
				children: "Отмена"
			})]
		})
	});
}
function ConfirmReset() {
	const closeDialog = useKontrol((state) => state.closeDialog);
	const resetAll = useKontrol((state) => state.resetAll);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: "Сбросить все данные?",
		description: "Задачи, сотрудники и история будут удалены. Настройки организации сохранятся. Демонстрационный набор сам не вернётся — для этого есть отдельная кнопка.",
		onClose: closeDialog,
		tone: "danger",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "danger",
				onClick: () => resetAll(),
				children: "Сбросить данные"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "secondary",
				onClick: closeDialog,
				children: "Отмена"
			})]
		})
	});
}
var NAV = [
	{
		to: "/",
		label: "Обзор",
		icon: LayoutDashboard
	},
	{
		to: "/tasks",
		label: "Все задачи",
		icon: ListTodo
	},
	{
		to: "/deadlines",
		label: "Контроль сроков",
		icon: CalendarClock
	},
	{
		to: "/reports",
		label: "Отчёты",
		icon: ChartColumn
	},
	{
		to: "/history",
		label: "История изменений",
		icon: History
	},
	{
		to: "/employees",
		label: "Сотрудники",
		icon: Users
	},
	{
		to: "/settings",
		label: "Настройки",
		icon: Settings
	}
];
function initials(name) {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase() || "К";
}
function Mark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "relative grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-on-primary shadow-primary",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
			viewBox: "0 0 32 32",
			className: "size-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M7.5 16.6 13 22.2 24.5 10",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "2.6",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-teal ring-2 ring-navy" })]
	});
}
function Brand({ organization }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-4 pt-4 pb-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-extrabold tracking-widest text-on-navy",
					children: "КОНТРОЛЬ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-navy-muted",
					children: "Рабочее пространство"
				})]
			})]
		}), organization ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 truncate rounded-lg bg-navy-hover px-3 py-1.5 text-xs font-medium text-on-navy",
			children: organization
		}) : null]
	});
}
function NavLinks({ pathname, onNavigate }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "flex flex-col gap-0.5 px-3",
		"aria-label": "Разделы",
		children: NAV.map((item) => {
			const active = pathname === item.to;
			const Icon = item.icon;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: item.to,
				"aria-current": active ? "page" : void 0,
				onClick: onNavigate,
				className: clsx("flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm font-semibold transition-colors", active ? "bg-primary text-on-primary shadow-primary" : "text-navy-muted hover:bg-navy-hover hover:text-on-navy"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "size-4 shrink-0",
					"aria-hidden": "true"
				}), item.label]
			}, item.to);
		})
	});
}
function UserChip({ name }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-auto flex items-center gap-2.5 border-t border-navy-line px-5 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-7 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-bold text-on-primary",
			children: initials(name)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-sm font-semibold leading-tight text-on-navy",
				children: name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "truncate text-[11px] leading-tight text-navy-muted",
				children: "Локальная демонстрация"
			})]
		})]
	});
}
function AppShell({ title, subtitle, actions, children }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const booted = useKontrol((state) => state.booted);
	const settings = useKontrol((state) => state.settings);
	const storageError = useKontrol((state) => state.storageError);
	const dismissStorageError = useKontrol((state) => state.dismissStorageError);
	const boot = useKontrol((state) => state.boot);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		boot();
	}, [boot]);
	(0, import_react.useEffect)(() => {
		setMenuOpen(false);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		if (!booted) return;
		document.title = `${title} — Контроль`;
	}, [booted, title]);
	(0, import_react.useEffect)(() => {
		if (!menuOpen) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previous;
		};
	}, [menuOpen]);
	const today = todayISO();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-canvas text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "fixed inset-y-0 left-0 z-20 hidden w-64 flex-col bg-navy md:flex",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, { organization: booted ? settings.organizationName : void 0 }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pb-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLinks, { pathname })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserChip, { name: booted ? settings.currentUserName : "Загрузка" })
				]
			}),
			menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-30 md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute inset-0 bg-navy/60",
					"aria-label": "Закрыть меню",
					onClick: () => setMenuOpen(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-navy shadow-pop",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, { organization: booted ? settings.organizationName : void 0 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavLinks, {
							pathname,
							onNavigate: () => setMenuOpen(false)
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserChip, { name: booted ? settings.currentUserName : "Загрузка" })
					]
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 md:pl-64",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
					className: "sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur-md",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex w-full max-w-7xl flex-wrap items-center gap-3 px-4 py-3 md:px-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "inline-flex size-11 items-center justify-center rounded-lg text-ink hover:bg-canvas md:hidden",
								"aria-label": "Открыть меню",
								onClick: () => setMenuOpen(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
									className: "size-5",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold tracking-wide text-muted",
									children: booted ? `Сегодня · ${formatDate(today, settings.dateFormat)}` : "Контроль"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "truncate text-lg font-bold tracking-tight text-ink md:text-xl",
									children: booted ? title : "Контроль"
								})]
							}),
							booted && actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: actions
							}) : null
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto w-full max-w-7xl px-4 py-5 md:px-8 md:py-6",
					children: !booted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "Загрузка рабочего пространства…"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-3xl text-sm text-pretty text-muted",
							children: subtitle
						}) : null,
						storageError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap items-start justify-between gap-3 rounded-xl border border-orange/30 bg-soon-soft px-4 py-3 text-sm text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-3xl text-pretty",
								children: storageError
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-11 shrink-0 font-semibold text-primary",
								onClick: dismissStorageError,
								children: "Скрыть"
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: subtitle || storageError ? "mt-5" : "",
							children
						})
					] })
				})]
			}),
			booted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHost, {}) : null
		]
	});
}
export { priorityLabel as A, formatDate as C, isOverdue as D, historyFiltersActive as E, todayISO as F, useKontrol as I, sortTasks as M, statusLabel as N, isStatus as O, taskCode as P, filtersActive as S, historyActionLabel as T, dueGroup as _, FilterSelect as a, filterHistory as b, PRIORITY_ORDER as c, STATUS_ORDER as d, StatCard as f, buildReport as g, assigneeName as h, FilterNote as i, priorityRank as j, localDateOfInstant as k, PriorityBadge as l, TaskLine as m, Button as n, HISTORY_ACTIONS as o, StatusBadge as p, EmptyState as r, PRIORITY_COLOR as s, AppShell as t, STATUS_COLOR as u, dueTextClass as v, formatDateTime as w, filterTasks as x, employeeWorkload as y };

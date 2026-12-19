import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { C as formatDate, F as todayISO, I as useKontrol, n as Button, t as AppShell } from "./shell-DafNjpbB.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/settings-CYBw9blY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FORMATS = [
	{
		id: "dmy",
		label: "ДД.ММ.ГГГГ"
	},
	{
		id: "iso",
		label: "ГГГГ-ММ-ДД"
	},
	{
		id: "long",
		label: "Д месяц ГГГГ"
	}
];
function SettingsPage() {
	const settings = useKontrol((state) => state.settings);
	const tasks = useKontrol((state) => state.tasks);
	const employees = useKontrol((state) => state.employees);
	const history = useKontrol((state) => state.history);
	const updateSettings = useKontrol((state) => state.updateSettings);
	const openDialog = useKontrol((state) => state.openDialog);
	const [organizationName, setOrganizationName] = (0, import_react.useState)(settings.organizationName);
	const [currentUserName, setCurrentUserName] = (0, import_react.useState)(settings.currentUserName);
	const [dateFormat, setDateFormat] = (0, import_react.useState)(settings.dateFormat);
	const [message, setMessage] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const today = todayISO();
	(0, import_react.useEffect)(() => {
		setOrganizationName(settings.organizationName);
		setCurrentUserName(settings.currentUserName);
		setDateFormat(settings.dateFormat);
	}, [settings]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: "Настройки",
		subtitle: "Название организации, формат даты и управление демонстрационными данными.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "max-w-xl rounded-xl bg-surface p-5 shadow-card",
			onSubmit: (event) => {
				event.preventDefault();
				const result = updateSettings({
					organizationName,
					currentUserName,
					dateFormat
				});
				if (result) {
					setError(result);
					setMessage("");
					return;
				}
				setError("");
				setMessage("Настройки сохранены.");
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Название организации"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: organizationName,
						onChange: (event) => setOrganizationName(event.target.value),
						className: "h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mb-1.5 block text-sm font-medium",
						children: "Имя текущего пользователя"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: currentUserName,
						onChange: (event) => setCurrentUserName(event.target.value),
						className: "h-11 w-full rounded-lg border border-line bg-surface px-3 text-sm"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "text-sm font-medium",
						children: "Формат даты"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 grid gap-2",
						children: FORMATS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: clsx("flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2", dateFormat === item.id ? "border-primary bg-primary-soft" : "border-line hover:bg-canvas"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "radio",
								name: "date-format",
								value: item.id,
								checked: dateFormat === item.id,
								onChange: () => setDateFormat(item.id)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm",
								children: [item.label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-muted",
									children: [" · ", formatDate(today, item.id)]
								})]
							})]
						}, item.id))
					})]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-late",
					children: error
				}) : null,
				message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-done",
					role: "status",
					children: message
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						children: "Сохранить настройки"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-pretty text-muted",
					children: [
						"Данные хранятся в этом браузере и не отправляются на сервер. Сейчас в системе: задач ",
						tasks.length,
						", сотрудников ",
						employees.length,
						", записей истории ",
						history.length,
						"."
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-4 max-w-xl rounded-xl bg-surface p-5 shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base font-semibold tracking-tight",
					children: "Демонстрационные данные"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-pretty text-muted",
					children: "Восстановление возвращает исходный тестовый набор. Сброс очищает задачи, сотрудников и историю и не запускается без подтверждения."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: () => openDialog({ type: "confirm-restore" }),
						children: "Восстановить демонстрационные данные"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "danger",
						onClick: () => openDialog({ type: "confirm-reset" }),
						children: "Сбросить все данные"
					})]
				})
			]
		})]
	});
}
export { SettingsPage as component };

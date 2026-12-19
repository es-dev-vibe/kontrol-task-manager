import { a as Bar, c as Tooltip, i as CartesianGrid, n as YAxis, o as Cell, r as XAxis, s as ResponsiveContainer, t as BarChart } from "../_libs/recharts+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/distribution-chart-C8AHO_3w.js
var import_jsx_runtime = require_jsx_runtime();
function DistributionChart({ data }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-60 w-full",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
				data,
				layout: "vertical",
				margin: {
					top: 4,
					right: 16,
					left: 0,
					bottom: 0
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
						horizontal: false,
						stroke: "var(--color-line)",
						strokeDasharray: "3 3"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
						type: "number",
						allowDecimals: false,
						axisLine: false,
						tickLine: false,
						tick: {
							fill: "var(--color-muted)",
							fontSize: 12
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
						type: "category",
						dataKey: "name",
						width: 112,
						axisLine: false,
						tickLine: false,
						tick: {
							fill: "var(--color-ink)",
							fontSize: 12
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
						cursor: { fill: "var(--color-primary-soft)" },
						formatter: (value) => [String(value ?? 0), "Задач"],
						contentStyle: {
							background: "var(--color-surface)",
							border: "1px solid var(--color-line)",
							borderRadius: 12,
							color: "var(--color-ink)",
							boxShadow: "var(--shadow-pop)",
							fontSize: 13
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
						dataKey: "value",
						isAnimationActive: false,
						radius: [
							0,
							8,
							8,
							0
						],
						maxBarSize: 18,
						name: "Задач",
						children: data.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: item.fill }, item.name))
					})
				]
			})
		})
	});
}
export { DistributionChart };

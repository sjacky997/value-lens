import { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { DIMENSIONS } from "../lib/dimensions.js";
import { useI18n } from "../lib/i18n.jsx";

export default function TrendChart({ scores }) {
  const { t } = useI18n();
  const [metric, setMetric] = useState("total_score");
  const options = [
    { key: "total_score", label: t("dimension.total") },
    ...DIMENSIONS.map((dimension) => ({
      key: dimension.key,
      label: t(`dimension.${dimension.key}`),
    })),
    { key: "data_completeness", label: t("common.dataCompleteness") },
  ];
  const activeOption = options.find((option) => option.key === metric) ?? options[0];

  const data = [...(scores ?? [])]
    .sort((a, b) => a.fiscal_year - b.fiscal_year)
    .map((score) => ({
      label: `${score.fiscal_year} ${score.period}`,
      value: score[metric],
    }));

  return (
    <div>
      <div className="mb-3 flex justify-end">
        <label className="text-sm text-slate-600 dark:text-slate-300">
          {t("common.metric")}
          <select
            value={metric}
            onChange={(event) => setMetric(event.target.value)}
            className="ml-2 rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {options.map((option) => (
              <option key={option.key} value={option.key}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: -16 }}>
            <CartesianGrid stroke="var(--chart-grid)" strokeDasharray="4 4" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: "var(--chart-axis)", fontSize: 10 }}
              tickLine={false}
              interval={0}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: "var(--chart-axis)", fontSize: 12 }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--chart-tooltip-bg)",
                borderColor: "var(--chart-tooltip-border)",
                borderRadius: 12,
                fontSize: 12,
              }}
              labelStyle={{ color: "var(--chart-axis)" }}
            />
            <Line
              type="monotone"
              dataKey="value"
              name={activeOption.label}
              stroke="#2563eb"
              strokeWidth={2.5}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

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

const OPTIONS = [
  { key: "total_score", label: "總分" },
  ...DIMENSIONS.map((dimension) => ({
    key: dimension.key,
    label: dimension.label,
  })),
  { key: "data_completeness", label: "資料完整度" },
];

export default function TrendChart({ scores }) {
  const [metric, setMetric] = useState("total_score");
  const activeOption = OPTIONS.find((option) => option.key === metric) ?? OPTIONS[0];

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
          指標
          <select
            value={metric}
            onChange={(event) => setMetric(event.target.value)}
            className="ml-2 rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            {OPTIONS.map((option) => (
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
              tick={{ fill: "var(--chart-axis)", fontSize: 12 }}
              tickLine={false}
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

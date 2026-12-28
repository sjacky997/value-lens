import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";

import { DIMENSIONS } from "../lib/dimensions.js";

export default function ScoreRadar({ score }) {
  if (!score) {
    return (
      <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
        尚未有已發布評分
      </p>
    );
  }

  const data = DIMENSIONS.map((dimension) => ({
    dimension: dimension.label,
    score: score[dimension.key] ?? 0,
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="var(--chart-grid)" />
          <PolarAngleAxis
            dataKey="dimension"
            tick={{ fill: "var(--chart-axis)", fontSize: 12 }}
          />
          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar
            name="分數"
            dataKey="score"
            stroke="#2563eb"
            fill="#2563eb"
            fillOpacity={0.25}
            isAnimationActive={false}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

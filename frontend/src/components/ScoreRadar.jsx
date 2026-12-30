import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";

import { DIMENSIONS } from "../lib/dimensions.js";
import { useI18n } from "../lib/i18n.jsx";

export default function ScoreRadar({ score }) {
  const { t } = useI18n();
  if (!score) {
    return (
      <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
        {t("company.noScoreYet")}
      </p>
    );
  }

  const data = DIMENSIONS.map((dimension) => ({
    dimension: t(`dimension.${dimension.key}`),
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
            name={t("common.score")}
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

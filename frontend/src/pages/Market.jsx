import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useApi } from "../api/useApi.js";
import Card from "../components/Card.jsx";
import { ErrorState, LoadingState } from "../components/PageFeedback.jsx";
import { formatNumber, formatPercentChange } from "../lib/format.js";
import { apiErrorMessage, useI18n } from "../lib/i18n.jsx";
import { marketDisplayName } from "../lib/names.js";

const REGION_ORDER = ["US", "CN", "HK", "JP", "SG"];
const CATEGORY_ORDER = ["growth", "inflation", "rates", "liquidity", "credit", "valuation", "sentiment"];

export default function Market() {
  const { lang, t } = useI18n();
  const marketApi = useApi("/api/market");
  const macroApi = useApi("/api/macro");
  const [selectedMacroKey, setSelectedMacroKey] = useState("");
  const [regionFilter, setRegionFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [macroSearch, setMacroSearch] = useState("");

  const marketItems = marketApi.data?.items ?? [];
  const macroItems = macroApi.data?.items ?? [];

  const latestMarket = useMemo(() => {
    const map = new Map();
    for (const item of marketItems) {
      const existing = map.get(item.symbol);
      if (!existing || item.as_of_date > existing.as_of_date) {
        map.set(item.symbol, item);
      }
    }
    return [...map.values()];
  }, [marketItems]);

  const macroGroups = useMemo(() => {
    const map = new Map();
    for (const item of macroItems) {
      const key = `${item.indicator}::${item.region}`;
      if (!map.has(key)) {
        map.set(key, {
          key,
          indicator: item.indicator,
          region: item.region,
          category: item.category || "other",
          unit: item.unit,
          items: [],
        });
      }
      map.get(key).items.push(item);
    }
    return [...map.values()].map((group) => {
      const items = [...group.items].sort((a, b) =>
        a.as_of_date.localeCompare(b.as_of_date),
      );
      return { ...group, items, latest: items[items.length - 1] };
    });
  }, [macroItems]);

  const filteredMacroGroups = useMemo(() => {
    const keyword = macroSearch.trim().toLowerCase();
    return macroGroups.filter(
      (group) =>
        (regionFilter === "ALL" || group.region === regionFilter) &&
        (categoryFilter === "ALL" || group.category === categoryFilter) &&
        (!keyword || group.indicator.toLowerCase().includes(keyword)),
    );
  }, [macroGroups, regionFilter, categoryFilter, macroSearch]);

  const activeGroup =
    filteredMacroGroups.find((group) => group.key === selectedMacroKey) ??
    filteredMacroGroups[0];

  const chartData = (activeGroup?.items ?? []).map((item) => ({
    as_of_date: item.as_of_date,
    value: item.value,
  }));

  const loading =
    (marketApi.loading && !marketApi.data) || (macroApi.loading && !macroApi.data);
  const failed =
    (marketApi.error && !marketApi.data) || (macroApi.error && !macroApi.data);

  if (loading) {
    return <LoadingState label={t("market.loading")} />;
  }

  if (failed) {
    return (
      <ErrorState
        message={apiErrorMessage(marketApi.error ?? macroApi.error, t)}
        onRetry={() => {
          marketApi.reload();
          macroApi.reload();
        }}
      />
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("market.title")}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {t("market.subtitle")}
        </p>
      </div>

      <Card title={t("market.marketIndices")} subtitle={t("market.latestSnapshot")}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {latestMarket.map((item) => {
            const positive = Number(item.change_pct) >= 0;
            return (
              <div
                key={item.symbol}
                className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
              >
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {item.symbol}
                </p>
                <p className="mt-1 truncate text-sm font-medium" title={marketDisplayName(item, lang)}>
                  {marketDisplayName(item, lang)}
                </p>
                <p className="mt-2 text-xl font-semibold tabular-nums">
                  {formatNumber(item.value, 2)}
                </p>
                <p
                  className={`mt-1 text-xs font-medium tabular-nums ${
                    positive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {formatPercentChange(item.change_pct)}
                </p>
                <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
                  {item.as_of_date}
                </p>
              </div>
            );
          })}
          {!latestMarket.length && (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400 sm:col-span-2 lg:col-span-5">
              {t("market.noMarketData")}
            </p>
          )}
        </div>
      </Card>

      <div className="mt-4">
        <Card title={t("market.macroIndicators")} subtitle={t("market.macroSubtitle")}>
          <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="flex flex-1 flex-wrap gap-2">
              <input
                type="search"
                value={macroSearch}
                onChange={(event) => setMacroSearch(event.target.value)}
                placeholder={t("market.searchPlaceholder")}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none sm:w-56 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              <select
                value={regionFilter}
                onChange={(event) => setRegionFilter(event.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <option value="ALL">{t("market.allRegions")}</option>
                {REGION_ORDER.map((region) => (
                  <option key={region} value={region}>
                    {t(`region.${region}`)}
                  </option>
                ))}
              </select>
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <option value="ALL">{t("market.allCategories")}</option>
                {CATEGORY_ORDER.map((category) => (
                  <option key={category} value={category}>
                    {t(`macroCategory.${category}`)}
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t("market.showingIndicators", {
                shown: filteredMacroGroups.length,
                total: macroGroups.length,
              })}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMacroGroups.map((group) => {
              const active = activeGroup?.key === group.key;
              return (
                <button
                  key={group.key}
                  type="button"
                  onClick={() => setSelectedMacroKey(group.key)}
                  className={`rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500 dark:border-blue-400 dark:bg-blue-950/40 dark:ring-blue-400"
                      : "border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-medium">{group.indicator}</span>
                    <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {t(`region.${group.region}`)}
                    </span>
                  </div>
                  <p className="mt-2 text-2xl font-semibold tabular-nums">
                    {formatNumber(group.latest.value, 2)}
                    <span className="ml-1 text-sm font-normal text-slate-500 dark:text-slate-400">
                      {group.unit}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {group.latest.as_of_date}
                  </p>
                </button>
              );
            })}
          </div>
          {!filteredMacroGroups.length && (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {t("market.noMacroMatches")}
            </p>
          )}
        </Card>
      </div>

      {activeGroup && (
        <div className="mt-4">
          <Card
            title={t("market.indicatorRegion", {
              indicator: activeGroup.indicator,
              region: t(`region.${activeGroup.region}`),
            })}
            subtitle={t("market.chartSubtitle", { unit: activeGroup.unit })}
          >
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 8, right: 16, bottom: 0, left: -8 }}>
                  <CartesianGrid
                    stroke="var(--chart-grid)"
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="as_of_date"
                    tick={{ fill: "var(--chart-axis)", fontSize: 12 }}
                    tickLine={false}
                    minTickGap={40}
                    tickFormatter={(value) => String(value).slice(0, 7)}
                  />
                  <YAxis
                    domain={["auto", "auto"]}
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
                    formatter={(value) => [
                      `${formatNumber(value, 2)} ${activeGroup.unit}`,
                      activeGroup.indicator,
                    ]}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#2563eb"
                    strokeWidth={2.5}
                    dot={activeGroup.items.length > 80 ? false : { r: 3 }}
                    activeDot={{ r: 6 }}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              {t("market.source", { source: activeGroup.latest.source ?? "—" })} ·{" "}
              {t("market.period", {
                from: activeGroup.items[0]?.as_of_date,
                to: activeGroup.latest.as_of_date,
                count: activeGroup.items.length,
              })}
            </p>
          </Card>
        </div>
      )}
    </div>
  );
}

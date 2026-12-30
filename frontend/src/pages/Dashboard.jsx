import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useApi } from "../api/useApi.js";
import Card from "../components/Card.jsx";
import ConclusionBadge from "../components/ConclusionBadge.jsx";
import { ErrorState, LoadingState } from "../components/PageFeedback.jsx";
import StatCard from "../components/StatCard.jsx";
import { DIMENSIONS } from "../lib/dimensions.js";
import { formatDate, formatDateTime, formatScore } from "../lib/format.js";
import { apiErrorMessage, useI18n } from "../lib/i18n.jsx";
import { companyDisplayName } from "../lib/names.js";

const SCORE_COLUMN_DEFS = [
  { key: "total_score", labelKey: "dimension.total" },
  ...DIMENSIONS.map((dimension) => ({
    key: dimension.key,
    labelKey: `dimension.${dimension.key}`,
  })),
  { key: "data_completeness", labelKey: "common.dataCompleteness" },
];

const SCORE_BANDS = [
  { label: "90–100", labelKey: "90–100", min: 90, max: 100.01 },
  { label: "80–89", labelKey: "80–89", min: 80, max: 90 },
  { label: "70–79", labelKey: "70–79", min: 70, max: 80 },
  { label: "60–69", labelKey: "60–69", min: 60, max: 70 },
  { label: "低於 60", labelKey: "dashboard.below60", min: Number.NEGATIVE_INFINITY, max: 60 },
];

function SortHeader({ column, label, sortKey, sortDir, onSort, align = "right" }) {
  const active = sortKey === column;
  return (
    <th
      className={`whitespace-nowrap px-2 py-2 text-xs font-medium text-slate-500 dark:text-slate-400 ${
        align === "left" ? "text-left" : "text-right"
      }`}
    >
      <button
        type="button"
        onClick={() => onSort(column)}
        className="inline-flex items-center gap-1 transition hover:text-slate-900 dark:hover:text-white"
      >
        {label}
        <span className="text-[10px]">{active ? (sortDir === "desc" ? "▼" : "▲") : ""}</span>
      </button>
    </th>
  );
}

function RankList({ items, emptyText, lang }) {
  if (!items?.length) {
    return <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">{emptyText}</p>;
  }
  return (
    <ol className="space-y-1">
      {items.map((item, index) => (
        <li key={item.ticker}>
          <Link
            to={`/company/${encodeURIComponent(item.ticker)}`}
            className="flex items-center justify-between gap-3 rounded-lg px-2 py-2 transition hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <span className="flex min-w-0 items-center gap-2">
              <span className="w-4 text-xs text-slate-400">{index + 1}</span>
              <span className="font-medium">{item.ticker}</span>
              <span className="truncate text-xs text-slate-500 dark:text-slate-400">
                {companyDisplayName({ name: item.name }, lang)}
              </span>
            </span>
            <span className="font-semibold tabular-nums">
              {formatScore(item.latest_score?.total_score, 1)}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export default function Dashboard() {
  const { lang, t } = useI18n();
  const summaryApi = useApi("/api/dashboard/summary");
  const companiesApi = useApi("/api/companies");

  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("all");
  const [region, setRegion] = useState("all");
  const [sortKey, setSortKey] = useState("total_score");
  const [sortDir, setSortDir] = useState("desc");

  const companies = companiesApi.data?.items ?? [];
  const summary = summaryApi.data;
  const locale = lang === "en" ? "en-US" : "zh-TW";
  const scoreColumns = SCORE_COLUMN_DEFS.map((column) => ({
    ...column,
    label: t(column.labelKey),
  }));
  const scoreBands = SCORE_BANDS.map((band) => ({
    ...band,
    label: t(band.labelKey),
  }));

  const sectors = useMemo(
    () => [...new Set(companies.map((company) => company.sector))].sort(),
    [companies],
  );

  const rows = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const regionForMarket = (market) => {
      if (["NASDAQ", "NYSE", "OTC"].includes(market)) return "US";
      if (market === "HKEX") return "HK";
      if (["SSE", "SZSE"].includes(market)) return "CN";
      if (market === "TSE") return "JP";
      if (market === "SGX") return "SG";
      return "OTHER";
    };
    return companies
      .filter(
        (company) =>
          (sector === "all" || company.sector === sector) &&
          (region === "all" || regionForMarket(company.market) === region) &&
          (!keyword ||
            company.ticker.toLowerCase().includes(keyword) ||
            company.name.toLowerCase().includes(keyword) ||
            companyDisplayName(company, "en").toLowerCase().includes(keyword)),
      )
      .sort((a, b) => {
        const getValue = (company) => {
          if (sortKey === "ticker") return company.ticker;
          if (sortKey === "name") return companyDisplayName(company, lang);
          return company.latest_score?.[sortKey] ?? -1;
        };
        const left = getValue(a);
        const right = getValue(b);
        if (typeof left === "string") {
          return sortDir === "asc" ? left.localeCompare(right) : right.localeCompare(left);
        }
        return sortDir === "asc" ? left - right : right - left;
      });
  }, [companies, query, sector, region, sortKey, sortDir]);

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir((direction) => (direction === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  if (companiesApi.loading && !companiesApi.data) {
    return <LoadingState label={t("dashboard.loading")} />;
  }

  if (companiesApi.error && !companiesApi.data) {
    return (
      <ErrorState
        message={apiErrorMessage(companiesApi.error, t)}
        onRetry={() => {
          companiesApi.reload();
          summaryApi.reload();
        }}
      />
    );
  }

  const chartData = scoreBands.map((band) => ({
    band: band.label,
    count: rows.filter((company) => {
      const total = company.latest_score?.total_score;
      return total != null && total >= band.min && total < band.max;
    }).length,
  }));

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("dashboard.title")}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {t("dashboard.subtitle")}
        </p>
      </div>

      {summaryApi.error && (
        <div className="mb-4">
          <ErrorState message={apiErrorMessage(summaryApi.error, t)} onRetry={summaryApi.reload} />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label={t("dashboard.totalCompanies")} value={summary?.total_companies ?? "—"} hint={t("dashboard.activeStatus")} />
        <StatCard
          label={t("dashboard.publishedScores")}
          value={summary?.published_scores ?? "—"}
          hint={t("dashboard.publishedAnalyses", { count: summary?.published_analyses ?? "—" })}
        />
        <StatCard
          label={t("dashboard.averageScore")}
          value={summary?.average_total_score != null ? formatScore(summary.average_total_score, 1) : "—"}
          hint={t("dashboard.latestPerCompany")}
        />
        <StatCard
          label={t("dashboard.lastUpdated")}
          value={summary?.last_updated ? formatDate(summary.last_updated, locale) : "—"}
          hint={summary?.last_updated ? formatDateTime(summary.last_updated, locale) : undefined}
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card title={t("dashboard.top")}>
          <RankList items={summary?.top} emptyText={t("dashboard.noScores")} lang={lang} />
        </Card>
        <Card title={t("dashboard.bottom")} subtitle={t("dashboard.bottomSubtitle")}>
          <RankList items={summary?.bottom} emptyText={t("dashboard.noScores")} lang={lang} />
        </Card>
        <Card title={t("dashboard.coverageWarnings")} subtitle={t("dashboard.coverageWarningsSubtitle")}>
          {summary?.completeness_warnings?.length ? (
            <ul className="space-y-2">
              {summary.completeness_warnings.map((item) => (
                <li key={item.ticker}>
                  <Link
                    to={`/company/${encodeURIComponent(item.ticker)}`}
                    className="flex items-center justify-between rounded-lg px-2 py-2 transition hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <span className="font-medium">{item.ticker}</span>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      {t("dashboard.coverage", { value: formatScore(item.latest_score?.data_completeness) })}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
              {t("dashboard.allCoverageOk")}
            </p>
          )}
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <Card title={t("dashboard.scoreDistribution")} subtitle={t("dashboard.scoreDistributionSubtitle")} className="lg:col-span-3">
          {rows.length ? (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
                  <CartesianGrid
                    stroke="var(--chart-grid)"
                    strokeDasharray="4 4"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="band"
                    tick={{ fill: "var(--chart-axis)", fontSize: 12 }}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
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
                    formatter={(value) => [value, t("dashboard.companyCount")]}
                  />
                  <Bar
                    dataKey="count"
                    fill="#2563eb"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={56}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="py-16 text-center text-sm text-slate-500 dark:text-slate-400">
              {t("dashboard.noMatches")}
            </p>
          )}
        </Card>

        <Card title={t("dashboard.scoringModel")} subtitle={t("dashboard.scoringModelSubtitle")} className="lg:col-span-2">
          <ul className="space-y-2">
            {DIMENSIONS.map((dimension) => (
              <li
                key={dimension.key}
                className="flex items-center justify-between border-b border-slate-100 pb-2 text-sm last:border-b-0 dark:border-slate-800"
              >
                <span className="text-slate-600 dark:text-slate-300">{t(`dimension.${dimension.key}`)}</span>
                <span className="tabular-nums text-slate-500 dark:text-slate-400">
                  {summary?.scoring?.weights?.[dimension.key] ?? "—"}%
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            {t("dashboard.riskNote")}
          </p>
        </Card>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center dark:border-slate-800">
          <div className="flex flex-1 flex-wrap items-center gap-2">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("dashboard.searchPlaceholder")}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none sm:w-64 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <select
              value={sector}
              onChange={(event) => setSector(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="all">{t("dashboard.allSectors")}</option>
              {sectors.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <select
              value={region}
              onChange={(event) => setRegion(event.target.value)}
              aria-label={t("dashboard.regionFilter")}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="all">{t("region.ALL")}</option>
              {["US", "HK", "CN", "JP", "SG"].map((item) => (
                <option key={item} value={item}>
                  {t(`region.${item}`)}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t("dashboard.showing", { shown: rows.length, total: companies.length })}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1180px] text-sm">
            <thead className="bg-slate-50 dark:bg-slate-950/50">
              <tr>
                <SortHeader
                  column="ticker"
                  label={t("common.company")}
                  sortKey={sortKey}
                  sortDir={sortDir}
                  onSort={handleSort}
                  align="left"
                />
                <th className="whitespace-nowrap px-2 py-2 text-left text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t("common.marketSector")}
                </th>
                {scoreColumns.map((column) => (
                  <SortHeader
                    key={column.key}
                    column={column.key}
                    label={column.label}
                    sortKey={sortKey}
                    sortDir={sortDir}
                    onSort={handleSort}
                  />
                ))}
                <th className="px-2 py-2 text-left text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t("common.conclusion")}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((company) => (
                <tr
                  key={company.ticker}
                  className="border-t border-slate-100 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                >
                  <td className="whitespace-nowrap px-2 py-2.5">
                    <Link
                      to={`/company/${encodeURIComponent(company.ticker)}`}
                      className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      {company.ticker}
                    </Link>
                    <div className="max-w-[12rem] truncate text-xs text-slate-500 dark:text-slate-400">
                      {companyDisplayName(company, lang)}
                    </div>
                  </td>
                  <td className="max-w-[10rem] truncate whitespace-nowrap px-2 py-2.5 text-xs text-slate-600 dark:text-slate-300" title={`${company.market} · ${company.sector}`}>
                    {company.market} · {company.sector}
                  </td>
                  {scoreColumns.map((column) => (
                    <td
                      key={column.key}
                      className={`whitespace-nowrap px-2 py-2.5 text-right tabular-nums ${
                        column.key === "total_score"
                          ? "font-semibold text-slate-900 dark:text-white"
                          : "text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {formatScore(
                        company.latest_score?.[column.key],
                        column.key === "total_score" ? 1 : 0,
                      )}
                    </td>
                  ))}
                  <td className="whitespace-nowrap px-2 py-2.5">
                    <ConclusionBadge conclusion={company.latest_score?.conclusion} />
                  </td>
                </tr>
              ))}
              {!rows.length && (
                <tr>
                  <td
                    colSpan={scoreColumns.length + 3}
                    className="px-3 py-10 text-center text-sm text-slate-500 dark:text-slate-400"
                  >
                    {t("dashboard.noMatches")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

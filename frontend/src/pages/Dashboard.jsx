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

const SCORE_COLUMNS = [
  { key: "total_score", label: "總分" },
  ...DIMENSIONS.map((dimension) => ({
    key: dimension.key,
    label: dimension.label,
  })),
  { key: "data_completeness", label: "完整度" },
];

const SCORE_BANDS = [
  { label: "90–100", min: 90, max: 100.01 },
  { label: "80–89", min: 80, max: 90 },
  { label: "70–79", min: 70, max: 80 },
  { label: "60–69", min: 60, max: 70 },
  { label: "低於 60", min: Number.NEGATIVE_INFINITY, max: 60 },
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

function RankList({ items, emptyText }) {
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
                {item.name}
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
  const summaryApi = useApi("/api/dashboard/summary");
  const companiesApi = useApi("/api/companies");

  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("all");
  const [sortKey, setSortKey] = useState("total_score");
  const [sortDir, setSortDir] = useState("desc");

  const companies = companiesApi.data?.items ?? [];
  const summary = summaryApi.data;

  const sectors = useMemo(
    () => [...new Set(companies.map((company) => company.sector))].sort(),
    [companies],
  );

  const rows = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return companies
      .filter(
        (company) =>
          (sector === "all" || company.sector === sector) &&
          (!keyword ||
            company.ticker.toLowerCase().includes(keyword) ||
            company.name.toLowerCase().includes(keyword)),
      )
      .sort((a, b) => {
        const getValue = (company) => {
          if (sortKey === "ticker") return company.ticker;
          if (sortKey === "name") return company.name;
          return company.latest_score?.[sortKey] ?? -1;
        };
        const left = getValue(a);
        const right = getValue(b);
        if (typeof left === "string") {
          return sortDir === "asc" ? left.localeCompare(right) : right.localeCompare(left);
        }
        return sortDir === "asc" ? left - right : right - left;
      });
  }, [companies, query, sector, sortKey, sortDir]);

  function handleSort(key) {
    if (sortKey === key) {
      setSortDir((direction) => (direction === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  if (companiesApi.loading && !companiesApi.data) {
    return <LoadingState label="正在載入企業評分…" />;
  }

  if (companiesApi.error && !companiesApi.data) {
    return (
      <ErrorState
        message={companiesApi.error.message}
        onRetry={() => {
          companiesApi.reload();
          summaryApi.reload();
        }}
      />
    );
  }

  const chartData = SCORE_BANDS.map((band) => ({
    band: band.label,
    count: rows.filter((company) => {
      const total = company.latest_score?.total_score;
      return total != null && total >= band.min && total < band.max;
    }).length,
  }));

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">企業評分總覽</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          以九大維度評估長期價值；所有分數為 0–100，總分依固定權重加權。
        </p>
      </div>

      {summaryApi.error && (
        <div className="mb-4">
          <ErrorState message={summaryApi.error.message} onRetry={summaryApi.reload} />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="企業總數" value={summary?.total_companies ?? "—"} hint="active 狀態" />
        <StatCard
          label="已發布評分"
          value={summary?.published_scores ?? "—"}
          hint={`已發布分析 ${summary?.published_analyses ?? "—"} 份`}
        />
        <StatCard
          label="平均總分"
          value={summary?.average_total_score != null ? formatScore(summary.average_total_score, 1) : "—"}
          hint="各企業最新評分"
        />
        <StatCard
          label="最後更新"
          value={summary?.last_updated ? formatDate(summary.last_updated) : "—"}
          hint={summary?.last_updated ? formatDateTime(summary.last_updated) : undefined}
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card title="Top 3 企業">
          <RankList items={summary?.top} emptyText="尚未有評分" />
        </Card>
        <Card title="Bottom 企業" subtitle="Top 3 以外的最低分企業">
          <RankList items={summary?.bottom} emptyText="尚未有評分" />
        </Card>
        <Card title="資料完整度警告" subtitle="最新評分完整度低於 70">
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
                      完整度 {formatScore(item.latest_score?.data_completeness)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
              全部企業的資料完整度皆 ≥ 70
            </p>
          )}
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-5">
        <Card title="評分分佈" subtitle="各企業最新總分區間" className="lg:col-span-3">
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
                    formatter={(value) => [value, "企業數"]}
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
              沒有符合篩選條件的企業
            </p>
          )}
        </Card>

        <Card title="評分模型" subtitle="九大維度與權重" className="lg:col-span-2">
          <ul className="space-y-2">
            {DIMENSIONS.map((dimension) => (
              <li
                key={dimension.key}
                className="flex items-center justify-between border-b border-slate-100 pb-2 text-sm last:border-b-0 dark:border-slate-800"
              >
                <span className="text-slate-600 dark:text-slate-300">{dimension.label}</span>
                <span className="tabular-nums text-slate-500 dark:text-slate-400">
                  {summary?.scoring?.weights?.[dimension.key] ?? "—"}%
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            風險韌性分數越高，代表風險越低。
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
              placeholder="搜尋 ticker 或企業名稱…"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none sm:w-64 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <select
              value={sector}
              onChange={(event) => setSector(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-800 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <option value="all">全部行業</option>
              {sectors.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            顯示 {rows.length} / {companies.length} 家企業
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1180px] text-sm">
            <thead className="bg-slate-50 dark:bg-slate-950/50">
              <tr>
                <SortHeader
                  column="ticker"
                  label="企業"
                  sortKey={sortKey}
                  sortDir={sortDir}
                  onSort={handleSort}
                  align="left"
                />
                <th className="whitespace-nowrap px-2 py-2 text-left text-xs font-medium text-slate-500 dark:text-slate-400">
                  市場 / 行業
                </th>
                {SCORE_COLUMNS.map((column) => (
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
                  結論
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
                      {company.name}
                    </div>
                  </td>
                  <td className="max-w-[10rem] truncate whitespace-nowrap px-2 py-2.5 text-xs text-slate-600 dark:text-slate-300" title={`${company.market} · ${company.sector}`}>
                    {company.market} · {company.sector}
                  </td>
                  {SCORE_COLUMNS.map((column) => (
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
                    colSpan={SCORE_COLUMNS.length + 3}
                    className="px-3 py-10 text-center text-sm text-slate-500 dark:text-slate-400"
                  >
                    沒有符合條件的企業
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

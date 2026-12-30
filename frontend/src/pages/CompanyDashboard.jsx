import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";

import { useApi } from "../api/useApi.js";
import Card from "../components/Card.jsx";
import ConclusionBadge from "../components/ConclusionBadge.jsx";
import { ErrorState, LoadingState } from "../components/PageFeedback.jsx";
import ScoreRadar from "../components/ScoreRadar.jsx";
import StatCard from "../components/StatCard.jsx";
import TrendChart from "../components/TrendChart.jsx";
import { formatNumber, formatScore } from "../lib/format.js";

export default function CompanyDashboard() {
  const { ticker } = useParams();
  const { data, loading, error, reload } = useApi(
    `/api/companies/${encodeURIComponent(ticker)}`,
  );

  if (loading && !data) {
    return <LoadingState label="正在載入企業資料…" />;
  }

  if (error && !data) {
    return (
      <div>
        <Link
          to="/"
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          ← 返回首頁
        </Link>
        <div className="mt-4">
          <ErrorState message={error.message} onRetry={reload} />
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  const { company, latest_score: latest, analyses, financial_reports: reports } = data;
  const analysis = data.latest_analysis;
  const structured = analysis?.structured;

  return (
    <div>
      <Link to="/" className="text-sm text-blue-600 hover:underline dark:text-blue-400">
        ← 返回首頁
      </Link>

      <div className="mb-6 mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{company.name}</h1>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              {company.status === "active" ? "運作中" : company.status}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span className="font-mono font-medium text-slate-700 dark:text-slate-200">
              {company.ticker}
            </span>
            <span>·</span>
            <span>{company.market}</span>
            <span>·</span>
            <span>{company.sector}</span>
            <span>·</span>
            <span>{company.currency}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to={`/company/${encodeURIComponent(company.ticker)}/financials`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            查看財報 TXT
          </Link>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            管理後台（下一階段）
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-5 text-white shadow-sm">
          <p className="text-xs font-medium tracking-wide text-blue-100">最新總分</p>
          <p className="mt-2 text-4xl font-bold tabular-nums">
            {formatScore(latest?.total_score, 1)}
          </p>
          <p className="mt-1 text-xs text-blue-100">
            {latest ? `${latest.fiscal_year} ${latest.period}` : "尚未發布"}
          </p>
        </div>
        <StatCard
          label="投資結論"
          value={<ConclusionBadge conclusion={latest?.conclusion} />}
          hint={
            latest
              ? analysis
                ? `${latest.fiscal_year} ${latest.period} 已發布`
                : "評分已發布；分析待補"
              : "尚未發布"
          }
        />
        <StatCard
          label="資料完整度"
          value={
            latest?.data_completeness != null
              ? `${formatScore(latest.data_completeness)}%`
              : "—"
          }
          hint="低於 70 會在首頁警示"
        />
        <StatCard
          label="分析信心"
          value={
            structured?.llm_confidence != null
              ? `${Math.round(structured.llm_confidence * 100)}%`
              : "—"
          }
          hint={analysis ? "LLM 自評信心" : "尚無已發布分析"}
        />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card
          title="九大維度"
          subtitle={latest ? `${latest.fiscal_year} ${latest.period} 評分` : "尚未發布"}
        >
          <ScoreRadar score={latest} />
        </Card>
        <Card title="年度趨勢" subtitle="切換指標觀察歷年變化">
          <TrendChart scores={data.scores} />
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card
          title="最新分析摘要"
          subtitle={
            analysis
              ? `${analysis.fiscal_year} ${analysis.period} · Schema ${analysis.schema_version}`
              : "尚未發布分析"
          }
          className="lg:col-span-2"
        >
          {analysis ? (
            <div className="md-content">
              <ReactMarkdown>{analysis.md_content}</ReactMarkdown>
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                此企業尚未有已發布的 LLM 分析；目前顯示的是已整理的財報關鍵數據與初步評分。
              </p>
              <Link
                to={`/company/${encodeURIComponent(company.ticker)}/financials`}
                className="mt-4 inline-flex items-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                查看財報關鍵數據
              </Link>
            </div>
          )}
        </Card>

        <div className="space-y-4">
          <Card title="估值區間">
            {structured?.valuation_range ? (
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  ["低", structured.valuation_range.low],
                  ["中", structured.valuation_range.mid],
                  ["高", structured.valuation_range.high],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-slate-50 px-2 py-3 dark:bg-slate-800/60"
                  >
                    <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                    <p className="mt-1 font-semibold tabular-nums">
                      {formatNumber(value)}
                    </p>
                  </div>
                ))}
                <p className="col-span-3 mt-1 text-xs text-slate-500 dark:text-slate-400">
                  幣別：{structured.valuation_range.currency}
                </p>
              </div>
            ) : (
              <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                尚無估值區間
              </p>
            )}
          </Card>

          <Card title="關鍵指標" subtitle="金額單位依財報文字盒">
            {structured?.key_metrics ? (
              <dl className="space-y-2 text-sm">
                {[
                  ["營業收入", formatNumber(structured.key_metrics.revenue)],
                  ["淨利", formatNumber(structured.key_metrics.net_income)],
                  ["自由現金流", formatNumber(structured.key_metrics.free_cash_flow)],
                  ["ROE", `${formatNumber(structured.key_metrics.roe)}%`],
                  ["負債 / 權益", `${formatNumber(structured.key_metrics.debt_to_equity)}x`],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-3">
                    <dt className="text-slate-600 dark:text-slate-300">{label}</dt>
                    <dd className="font-medium tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                尚無關鍵指標
              </p>
            )}
          </Card>

          <Card title="資料與版本">
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex justify-between gap-3">
                <span>已發布評分</span>
                <span className="tabular-nums">{data.scores.length} 筆</span>
              </li>
              <li className="flex justify-between gap-3">
                <span>已發布分析</span>
                <span className="tabular-nums">{analyses.length} 份</span>
              </li>
              <li className="flex justify-between gap-3">
                <span>財報文字盒</span>
                <span className="tabular-nums">{reports.length} 份</span>
              </li>
              {structured?.source_hash && (
                <li className="pt-1">
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    分析依據 SHA-256
                  </span>
                  <code className="mt-1 block break-all font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    {structured.source_hash}
                  </code>
                </li>
              )}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

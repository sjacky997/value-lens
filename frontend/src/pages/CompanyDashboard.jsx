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
import { apiErrorMessage, useI18n } from "../lib/i18n.jsx";
import { companyDisplayName } from "../lib/names.js";

export default function CompanyDashboard() {
  const { lang, t } = useI18n();
  const { ticker } = useParams();
  const { data, loading, error, reload } = useApi(
    `/api/companies/${encodeURIComponent(ticker)}`,
  );

  if (loading && !data) {
    return <LoadingState label={t("company.loading")} />;
  }

  if (error && !data) {
    return (
      <div>
        <Link
          to="/"
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          {t("company.back")}
        </Link>
        <div className="mt-4">
          <ErrorState message={apiErrorMessage(error, t)} onRetry={reload} />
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
  const matchingAnalysis =
    analysis &&
    latest &&
    analysis.fiscal_year === latest.fiscal_year &&
    analysis.period === latest.period
      ? analysis
      : null;

  return (
    <div>
      <Link to="/" className="text-sm text-blue-600 hover:underline dark:text-blue-400">
        {t("company.back")}
      </Link>

      <div className="mb-6 mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {companyDisplayName(company, lang)}
            </h1>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              {company.status === "active" ? t("company.active") : company.status}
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
            {t("company.viewFinancials")}
          </Link>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {t("company.admin")}
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-5 text-white shadow-sm">
          <p className="text-xs font-medium tracking-wide text-blue-100">{t("company.latestTotal")}</p>
          <p className="mt-2 text-4xl font-bold tabular-nums">
            {formatScore(latest?.total_score, 1)}
          </p>
          <p className="mt-1 text-xs text-blue-100">
            {latest ? `${latest.fiscal_year} ${latest.period}` : t("company.notPublished")}
          </p>
        </div>
        <StatCard
          label={t("company.investmentConclusion")}
          value={<ConclusionBadge conclusion={latest?.conclusion} />}
          hint={
            latest
              ? matchingAnalysis
                ? t("company.publishedOn", { year: latest.fiscal_year, period: latest.period })
                : t("company.scorePublishedPendingAnalysis")
              : t("company.notPublished")
          }
        />
        <StatCard
          label={t("company.dataCompleteness")}
          value={
            latest?.data_completeness != null
              ? `${formatScore(latest.data_completeness)}%`
              : "—"
          }
          hint={t("company.below70Note")}
        />
        <StatCard
          label={t("company.analysisConfidence")}
          value={
            matchingAnalysis?.structured?.llm_confidence != null
              ? `${Math.round(matchingAnalysis.structured.llm_confidence * 100)}%`
              : "—"
          }
          hint={matchingAnalysis ? t("company.llmConfidence") : t("company.noAnalysisYet")}
        />
      </div>

      {latest?.data_completeness_note && (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-6 text-slate-600 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
          <p className="font-medium text-slate-700 dark:text-slate-200">{t("company.completenessDetail")}</p>
          <p className="mt-1">
            {lang === "en"
              ? latest.data_completeness_note_en || latest.data_completeness_note
              : latest.data_completeness_note}
          </p>
        </div>
      )}

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card
          title={t("company.dimensions")}
          subtitle={latest ? t("company.scorePeriod", { year: latest.fiscal_year, period: latest.period }) : t("company.notPublished")}
        >
          <ScoreRadar score={latest} />
        </Card>
        <Card title={t("company.yearTrend")} subtitle={t("company.yearTrendSubtitle")}>
          <TrendChart scores={data.scores} />
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card
          title={t("company.latestAnalysis")}
          subtitle={
            analysis
              ? t("company.analysisPeriod", {
                  year: analysis.fiscal_year,
                  period: analysis.period,
                  version: analysis.schema_version,
                })
              : t("company.noAnalysisTitle")
          }
          className="lg:col-span-2"
        >
          {analysis ? (
            <div className="md-content">
              <ReactMarkdown>
                {lang === "en" ? analysis.md_content_en || analysis.md_content : analysis.md_content}
              </ReactMarkdown>
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t("company.noAnalysisDescription")}
              </p>
              <Link
                to={`/company/${encodeURIComponent(company.ticker)}/financials`}
                className="mt-4 inline-flex items-center rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {t("company.viewKeyData")}
              </Link>
            </div>
          )}
        </Card>

        <div className="space-y-4">
          <Card
            title={t("company.valuationRange")}
            subtitle={analysis ? `${analysis.fiscal_year} ${analysis.period}` : undefined}
          >
            {structured?.valuation_range ? (
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  [t("company.low"), structured.valuation_range.low],
                  [t("company.mid"), structured.valuation_range.mid],
                  [t("company.high"), structured.valuation_range.high],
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
                  {t("company.currency")}：{structured.valuation_range.currency}
                </p>
              </div>
            ) : (
              <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                {t("company.noValuation")}
              </p>
            )}
          </Card>

          <Card
            title={t("company.keyMetrics")}
            subtitle={analysis
              ? `${analysis.fiscal_year} ${analysis.period} · ${t("company.keyMetricsNote")}`
              : t("company.keyMetricsNote")}
          >
            {structured?.key_metrics ? (
              <dl className="space-y-2 text-sm">
                {[
                  [t("company.revenue"), formatNumber(structured.key_metrics.revenue)],
                  [t("company.netIncome"), formatNumber(structured.key_metrics.net_income)],
                  [t("company.freeCashFlow"), formatNumber(structured.key_metrics.free_cash_flow)],
                  [t("company.roe"), `${formatNumber(structured.key_metrics.roe)}%`],
                  [t("company.debtToEquity"), `${formatNumber(structured.key_metrics.debt_to_equity)}x`],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-3">
                    <dt className="text-slate-600 dark:text-slate-300">{label}</dt>
                    <dd className="font-medium tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                {t("company.noKeyMetrics")}
              </p>
            )}
          </Card>

          <Card title={t("company.dataAndVersion")}>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex justify-between gap-3">
                <span>{t("company.publishedScores")}</span>
                <span className="tabular-nums">{data.scores.length} {t("company.count")}</span>
              </li>
              <li className="flex justify-between gap-3">
                <span>{t("company.publishedAnalyses")}</span>
                <span className="tabular-nums">{analyses.length} {t("company.countAnalysis")}</span>
              </li>
              <li className="flex justify-between gap-3">
                <span>{t("company.financialReports")}</span>
                <span className="tabular-nums">{reports.length} {t("company.countAnalysis")}</span>
              </li>
              {structured?.source_hash && (
                <li className="pt-1">
                  <span className="block text-xs text-slate-500 dark:text-slate-400">
                    {t("company.analysisSourceHash")}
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

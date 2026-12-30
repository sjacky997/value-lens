import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";

import { useApi } from "../api/useApi.js";
import Card from "../components/Card.jsx";
import CodeBox from "../components/CodeBox.jsx";
import { ErrorState, LoadingState } from "../components/PageFeedback.jsx";
import { formatDateTime } from "../lib/format.js";
import { apiErrorMessage, useI18n } from "../lib/i18n.jsx";
import { companyDisplayName } from "../lib/names.js";

function reportKey(report) {
  return `${report.fiscal_year}|${report.period}|${report.source}`;
}

export default function Financials() {
  const { lang, t } = useI18n();
  const locale = lang === "en" ? "en-US" : "zh-TW";
  const { ticker } = useParams();
  const navigate = useNavigate();

  const companiesApi = useApi("/api/companies");
  const reportsApi = useApi(`/api/companies/${encodeURIComponent(ticker)}/financials`);
  const analysesApi = useApi(`/api/companies/${encodeURIComponent(ticker)}/analyses`);

  const [selectedKey, setSelectedKey] = useState("");
  const [tab, setTab] = useState("txt");

  const reports = reportsApi.data?.items ?? [];
  const currentCompany = (companiesApi.data?.items ?? []).find(
    (company) => company.ticker === ticker,
  );
  const references = currentCompany?.references ?? [];
  const selectedReport =
    reports.find((report) => reportKey(report) === selectedKey) ?? reports[0];

  const analyses = analysesApi.data?.items ?? [];
  const matchedAnalysis = selectedReport
    ? analyses.find(
        (analysis) =>
          analysis.fiscal_year === selectedReport.fiscal_year &&
          analysis.period === selectedReport.period,
      )
    : null;

  const contentPath = selectedReport
    ? `/api/companies/${encodeURIComponent(ticker)}/financials/${selectedReport.fiscal_year}/${
        selectedReport.period
      }?source=${encodeURIComponent(selectedReport.source)}`
    : null;
  const contentApi = useApi(contentPath);

  if (reportsApi.loading && !reportsApi.data) {
    return <LoadingState label={t("financials.loadingList")} />;
  }

  if (reportsApi.error && !reportsApi.data) {
    return (
      <div>
        <Link
          to={`/company/${encodeURIComponent(ticker)}`}
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          {t("financials.back")}
        </Link>
        <div className="mt-4">
          <ErrorState message={apiErrorMessage(reportsApi.error, t)} onRetry={reportsApi.reload} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link
        to={`/company/${encodeURIComponent(ticker)}`}
        className="text-sm text-blue-600 hover:underline dark:text-blue-400"
      >
        {t("financials.back")}
      </Link>

      <div className="mb-6 mt-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("financials.title")}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {t("financials.subtitle")}
        </p>
      </div>

      <Card>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-slate-600 dark:text-slate-300">
            {t("financials.company")}
            <select
              value={ticker}
              onChange={(event) =>
                navigate(`/company/${encodeURIComponent(event.target.value)}/financials`)
              }
              className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {(companiesApi.data?.items ?? []).map((company) => (
                <option key={company.ticker} value={company.ticker}>
                  {company.ticker} · {companyDisplayName(company, lang)}
                </option>
              ))}
              {!companiesApi.data?.items?.some((company) => company.ticker === ticker) && (
                <option value={ticker}>{ticker}</option>
              )}
            </select>
          </label>

          <label className="text-sm text-slate-600 dark:text-slate-300">
            {t("financials.yearPeriod")}
            <select
              value={selectedReport ? reportKey(selectedReport) : ""}
              onChange={(event) => setSelectedKey(event.target.value)}
              className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {reports.map((report) => (
                <option key={reportKey(report)} value={reportKey(report)}>
                  {report.fiscal_year} {report.period} · {report.source}
                </option>
              ))}
            </select>
          </label>
        </div>
        {!reports.length && (
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            {t("financials.noReports")}
          </p>
        )}
      </Card>

      {selectedReport && (
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("txt")}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              tab === "txt"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "border border-slate-300 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            {t("financials.txtTab")}
          </button>
          <button
            type="button"
            onClick={() => setTab("md")}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              tab === "md"
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : "border border-slate-300 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            {t("financials.mdTab")}
          </button>
        </div>
      )}

      {selectedReport && tab === "txt" && (
        <div className="mt-4">
          {contentApi.loading && !contentApi.data && (
            <LoadingState label={t("financials.loadingContent")} />
          )}
          {contentApi.error && !contentApi.data && (
            <ErrorState message={apiErrorMessage(contentApi.error, t)} onRetry={contentApi.reload} />
          )}
          {contentApi.data && (
            <>
              <CodeBox
                filename={`${ticker}_${selectedReport.fiscal_year}_${selectedReport.period}.txt`}
                content={contentApi.data.content_txt}
                meta={`${t("financials.chars", { count: contentApi.data.char_count })} · SHA-256 ${
                  contentApi.data.content_hash?.slice(0, 16) ?? "—"
                }…`}
              />
              <Card className="mt-4">
                <dl className="grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">{t("financials.source")}</dt>
                    <dd className="mt-0.5">{contentApi.data.source}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">{t("financials.lastUpdated")}</dt>
                    <dd className="mt-0.5">{formatDateTime(contentApi.data.updated_at, locale)}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500 dark:text-slate-400">
                      {t("financials.fullHash")}
                    </dt>
                    <dd className="mt-0.5 break-all font-mono text-xs text-slate-600 dark:text-slate-300">
                      {contentApi.data.content_hash}
                    </dd>
                  </div>
                </dl>
              </Card>
            </>
          )}
        </div>
      )}

      {references.length > 0 && (
        <Card className="mt-4" title={t("financials.references")} subtitle={t("financials.referencesSubtitle")}>
          <ul className="space-y-2 text-sm">
            {references.map((reference, index) => (
              <li key={`${reference.url}-${index}`}>
                <a
                  href={reference.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 hover:underline dark:text-blue-400"
                >
                  {lang === "en" ? reference.label_en || reference.label : reference.label}
                </a>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {selectedReport && tab === "md" && (
        <div className="mt-4">
          {matchedAnalysis ? (
            <Card
              title={t("financials.analysisTitle", {
                year: matchedAnalysis.fiscal_year,
                period: matchedAnalysis.period,
              })}
              subtitle={t("financials.analysisPublished", {
                version: matchedAnalysis.schema_version,
                date: formatDateTime(matchedAnalysis.published_at, locale),
              })}
            >
              <div className="md-content">
                <ReactMarkdown>
                  {lang === "en"
                    ? matchedAnalysis.md_content_en || matchedAnalysis.md_content
                    : matchedAnalysis.md_content}
                </ReactMarkdown>
              </div>
            </Card>
          ) : (
            <Card>
              <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                {t("financials.noMd")}
              </p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}

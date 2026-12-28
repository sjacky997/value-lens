import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";

import { useApi } from "../api/useApi.js";
import Card from "../components/Card.jsx";
import CodeBox from "../components/CodeBox.jsx";
import { ErrorState, LoadingState } from "../components/PageFeedback.jsx";
import { formatDateTime } from "../lib/format.js";

function reportKey(report) {
  return `${report.fiscal_year}|${report.period}|${report.source}`;
}

export default function Financials() {
  const { ticker } = useParams();
  const navigate = useNavigate();

  const companiesApi = useApi("/api/companies");
  const reportsApi = useApi(`/api/companies/${encodeURIComponent(ticker)}/financials`);
  const analysesApi = useApi(`/api/companies/${encodeURIComponent(ticker)}/analyses`);

  const [selectedKey, setSelectedKey] = useState("");
  const [tab, setTab] = useState("txt");

  const reports = reportsApi.data?.items ?? [];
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
    return <LoadingState label="正在載入財報列表…" />;
  }

  if (reportsApi.error && !reportsApi.data) {
    return (
      <div>
        <Link
          to={`/company/${encodeURIComponent(ticker)}`}
          className="text-sm text-blue-600 hover:underline dark:text-blue-400"
        >
          ← 返回企業概覽
        </Link>
        <div className="mt-4">
          <ErrorState message={reportsApi.error.message} onRetry={reportsApi.reload} />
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
        ← 返回企業概覽
      </Link>

      <div className="mb-6 mt-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">財報文字盒</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          以偽代碼盒展示財報 TXT，可一鍵複製；所有內容皆為已發布資料。
        </p>
      </div>

      <Card>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-slate-600 dark:text-slate-300">
            企業
            <select
              value={ticker}
              onChange={(event) =>
                navigate(`/company/${encodeURIComponent(event.target.value)}/financials`)
              }
              className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              {(companiesApi.data?.items ?? []).map((company) => (
                <option key={company.ticker} value={company.ticker}>
                  {company.ticker} · {company.name}
                </option>
              ))}
              {!companiesApi.data?.items?.some((company) => company.ticker === ticker) && (
                <option value={ticker}>{ticker}</option>
              )}
            </select>
          </label>

          <label className="text-sm text-slate-600 dark:text-slate-300">
            財報年度 / 期間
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
            此企業尚未有已發布的財報文字盒。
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
            TXT 財報文字盒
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
            MD 分析稿
          </button>
        </div>
      )}

      {selectedReport && tab === "txt" && (
        <div className="mt-4">
          {contentApi.loading && !contentApi.data && (
            <LoadingState label="正在載入財報文字盒…" />
          )}
          {contentApi.error && !contentApi.data && (
            <ErrorState message={contentApi.error.message} onRetry={contentApi.reload} />
          )}
          {contentApi.data && (
            <>
              <CodeBox
                filename={`${ticker}_${selectedReport.fiscal_year}_${selectedReport.period}.txt`}
                content={contentApi.data.content_txt}
                meta={`字元數 ${contentApi.data.char_count} · SHA-256 ${
                  contentApi.data.content_hash?.slice(0, 16) ?? "—"
                }…`}
              />
              <Card className="mt-4">
                <dl className="grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">來源</dt>
                    <dd className="mt-0.5">{contentApi.data.source}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500 dark:text-slate-400">最後更新</dt>
                    <dd className="mt-0.5">{formatDateTime(contentApi.data.updated_at)}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500 dark:text-slate-400">
                      完整內容 SHA-256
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

      {selectedReport && tab === "md" && (
        <div className="mt-4">
          {matchedAnalysis ? (
            <Card
              title={`${matchedAnalysis.fiscal_year} ${matchedAnalysis.period} 分析稿`}
              subtitle={`Schema ${matchedAnalysis.schema_version} · 發布於 ${formatDateTime(
                matchedAnalysis.published_at,
              )}`}
            >
              <div className="md-content">
                <ReactMarkdown>{matchedAnalysis.md_content}</ReactMarkdown>
              </div>
            </Card>
          ) : (
            <Card>
              <p className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                此年度尚未有已發布的 MD 分析稿。
              </p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}

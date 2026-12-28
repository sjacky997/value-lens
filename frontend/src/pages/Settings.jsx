import { useState } from "react";

import { apiGet } from "../api/client.js";
import { useApi } from "../api/useApi.js";
import Card from "../components/Card.jsx";
import { useTheme } from "../lib/theme.js";

function backupFilename() {
  const stamp = new Date()
    .toISOString()
    .replace(/\.\d+Z$/, "")
    .replace(/:/g, "-");
  return `backup_${stamp}.json`;
}

export default function Settings() {
  const [theme, setTheme] = useTheme();
  const healthApi = useApi("/api/health");
  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState("");

  async function handleExport() {
    setExporting(true);
    setMessage("");
    try {
      const payload = await apiGet("/api/export");
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = backupFilename();
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      setMessage("已下載備份 JSON。");
    } catch (error) {
      setMessage(`匯出失敗：${error.message}`);
    } finally {
      setExporting(false);
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">設定</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          匯出備份、顯示偏好與版本資訊。
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="匯出備份" subtitle="公開資料全量匯出 JSON">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            包含企業、財報文字盒、評分、已發布分析、宏觀與市場資料（只含已發布資料）。
            檔名會包含時間戳，例如 backup_2026-12-29T10-00-00.json。
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExport}
              disabled={exporting}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {exporting ? "匯出中…" : "下載全量備份 JSON"}
            </button>
            {message && (
              <span className="text-sm text-slate-600 dark:text-slate-300">{message}</span>
            )}
          </div>
        </Card>

        <Card title="顯示偏好" subtitle="儲存於瀏覽器 localStorage">
          <p className="text-sm text-slate-600 dark:text-slate-300">主題</p>
          <div className="mt-2 inline-flex rounded-lg border border-slate-200 p-1 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                theme === "light"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              淺色
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                theme === "dark"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              深色
            </button>
          </div>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500 dark:text-slate-400">語言</dt>
              <dd>繁體中文</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500 dark:text-slate-400">目前主題</dt>
              <dd>{theme === "dark" ? "深色" : "淺色"}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            多語系切換預計在後續階段加入。
          </p>
        </Card>

        <Card title="匯入備份（下一階段）" subtitle="需 Admin 權限">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            ／admin 登入、匯入預覽差異與 upsert 將於 Stage 3 提供，目前尚未開放。
          </p>
        </Card>

        <Card title="清除紀錄（下一階段）" subtitle="需 Admin 權限與二次確認">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            清除前快照、輸入 CLEAR 二次確認、審計紀錄將於後續階段提供。
          </p>
        </Card>

        <Card title="關於" className="lg:col-span-2">
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">前端版本</dt>
              <dd className="mt-0.5 font-medium">0.1.0</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">API 版本</dt>
              <dd className="mt-0.5 font-medium">
                {healthApi.data?.version ?? "—"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">Schema 版本</dt>
              <dd className="mt-0.5 font-medium">
                {healthApi.data?.schema_version ?? "—"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">資料狀態</dt>
              <dd className="mt-0.5 font-medium">範例資料（非投資建議）</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            ValueLens — 以長期價值投資為核心的企業評估網站。規劃文件見
            docs/plan.md，金融指標公式見 docs/reference/fin-metric-algorithms.md。
          </p>
        </Card>
      </div>
    </div>
  );
}

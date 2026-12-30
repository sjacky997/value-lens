import { useState } from "react";

import { apiGet } from "../api/client.js";
import { useApi } from "../api/useApi.js";
import Card from "../components/Card.jsx";
import { LANGUAGES, apiErrorMessage, useI18n } from "../lib/i18n.jsx";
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
  const { lang, setLang, t } = useI18n();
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
      setMessage(t("settings.exportSuccess"));
    } catch (error) {
      setMessage(t("settings.exportFailed", { error: apiErrorMessage(error, t) }));
    } finally {
      setExporting(false);
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("settings.title")}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {t("settings.subtitle")}
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title={t("settings.export")} subtitle={t("settings.exportSubtitle")}>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t("settings.exportDescription")}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExport}
              disabled={exporting}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {exporting ? t("settings.exporting") : t("settings.exportButton")}
            </button>
            {message && (
              <span className="text-sm text-slate-600 dark:text-slate-300">{message}</span>
            )}
          </div>
        </Card>

        <Card title={t("settings.preferences")} subtitle={t("settings.preferencesSubtitle")}>
          <p className="text-sm text-slate-600 dark:text-slate-300">{t("settings.theme")}</p>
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
              {t("settings.light")}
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
              {t("settings.dark")}
            </button>
          </div>
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
            {t("settings.language")}
          </p>
          <div className="mt-2 inline-flex rounded-lg border border-slate-200 p-1 dark:border-slate-800">
            {LANGUAGES.map((language) => (
              <button
                key={language.code}
                type="button"
                onClick={() => setLang(language.code)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                  lang === language.code
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {language.label}
              </button>
            ))}
          </div>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500 dark:text-slate-400">{t("settings.language")}</dt>
              <dd>{lang === "en" ? "English" : "繁體中文"}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-500 dark:text-slate-400">{t("settings.currentTheme")}</dt>
              <dd>{theme === "dark" ? t("settings.dark") : t("settings.light")}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            {t("settings.languageNote")}
          </p>
        </Card>

        <Card title={t("settings.importTitle")} subtitle={t("settings.importSubtitle")}>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t("settings.importDescription")}
          </p>
        </Card>

        <Card title={t("settings.clearTitle")} subtitle={t("settings.clearSubtitle")}>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t("settings.clearDescription")}
          </p>
        </Card>

        <Card title={t("settings.about")} className="lg:col-span-2">
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{t("settings.frontendVersion")}</dt>
              <dd className="mt-0.5 font-medium">0.1.0</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{t("settings.apiVersion")}</dt>
              <dd className="mt-0.5 font-medium">
                {healthApi.data?.version ?? "—"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{t("settings.schemaVersion")}</dt>
              <dd className="mt-0.5 font-medium">
                {healthApi.data?.schema_version ?? "—"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{t("settings.dataStatus")}</dt>
              <dd className="mt-0.5 font-medium">{t("settings.dataStatusValue")}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            {t("settings.aboutNote")}
          </p>
        </Card>
      </div>
    </div>
  );
}

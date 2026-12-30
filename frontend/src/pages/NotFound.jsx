import { Link } from "react-router-dom";

import { useI18n } from "../lib/i18n.jsx";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">404</p>
      <h1 className="mt-2 text-2xl font-bold">{t("notFound.title")}</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        {t("notFound.description")}
      </p>
      <Link
        to="/"
        className="mt-5 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
      >
        {t("notFound.home")}
      </Link>
    </div>
  );
}

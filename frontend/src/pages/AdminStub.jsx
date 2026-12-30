import { Link } from "react-router-dom";

import Card from "../components/Card.jsx";
import { useI18n } from "../lib/i18n.jsx";

export default function AdminStub() {
  const { t } = useI18n();
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t("admin.title")}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {t("admin.subtitle")}
        </p>
      </div>

      <Card title={t("admin.nextFeatures")}>
        <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>{t("admin.feature1")}</li>
          <li>{t("admin.feature2")}</li>
          <li>{t("admin.feature3")}</li>
          <li>{t("admin.feature4")}</li>
          <li>{t("admin.feature5")}</li>
        </ul>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          {t("admin.note")}
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
        >
          {t("admin.backHome")}
        </Link>
      </Card>
    </div>
  );
}

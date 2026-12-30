import { conclusionTone } from "../lib/format.js";
import { useI18n } from "../lib/i18n.jsx";

export default function ConclusionBadge({ conclusion }) {
  const { t } = useI18n();
  if (!conclusion) {
    return <span className="text-slate-400">—</span>;
  }
  const key = `conclusion.${conclusion}`;
  const translated = t(key);
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${conclusionTone(
        conclusion,
      )}`}
    >
      {translated === key ? conclusion : translated}
    </span>
  );
}

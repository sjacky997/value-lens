import { conclusionLabel, conclusionTone } from "../lib/format.js";

export default function ConclusionBadge({ conclusion }) {
  if (!conclusion) {
    return <span className="text-slate-400">—</span>;
  }
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${conclusionTone(
        conclusion,
      )}`}
    >
      {conclusionLabel(conclusion)}
    </span>
  );
}

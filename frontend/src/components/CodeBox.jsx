import { useEffect, useRef, useState } from "react";

import { useI18n } from "../lib/i18n.jsx";

export default function CodeBox({ filename, content, meta }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    },
    [],
  );

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(content ?? "");
      setCopied(true);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 text-slate-100 shadow-lg">
      <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <span className="truncate font-mono text-xs text-slate-300">{filename}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition ${
            copied
              ? "bg-emerald-500 text-slate-950"
              : "bg-slate-700 text-slate-100 hover:bg-slate-600"
          }`}
        >
          {copied ? t("codebox.copied") : t("codebox.copy")}
        </button>
      </div>

      {meta && (
        <div className="border-b border-slate-800 px-4 py-2 font-mono text-[11px] text-slate-400">
          {meta}
        </div>
      )}

      <pre className="max-h-[30rem] overflow-auto p-4 text-xs leading-6">
        <code className="whitespace-pre font-mono">{content}</code>
      </pre>
    </div>
  );
}

export const CONCLUSION_LABELS = {
  strong_buy: "強力買入",
  buy: "買入",
  hold: "持有",
  avoid: "避開",
};

const CONCLUSION_TONES = {
  strong_buy: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  buy: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  hold: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  avoid: "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300",
};

export function conclusionLabel(value) {
  return CONCLUSION_LABELS[value] ?? value ?? "—";
}

export function conclusionTone(value) {
  return CONCLUSION_TONES[value] ?? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
}

export function formatScore(value, digits = 0) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "—";
  }
  return Number(value).toFixed(digits);
}

export function formatNumber(value, digits = 2) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "—";
  }
  return new Intl.NumberFormat("zh-Hant", {
    maximumFractionDigits: digits,
  }).format(Number(value));
}

export function formatDate(value, locale = "zh-TW") {
  if (!value) {
    return "—";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    const text = String(value);
    return text.length >= 10 ? text.slice(0, 10) : text;
  }
  return date.toLocaleDateString(locale, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export function formatDateTime(value, locale = "zh-TW") {
  if (!value) {
    return "—";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return String(value);
  }
  return date.toLocaleString(locale, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatPercentChange(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "—";
  }
  const number = Number(value);
  const sign = number > 0 ? "+" : "";
  return `${sign}${number.toFixed(2)}%`;
}

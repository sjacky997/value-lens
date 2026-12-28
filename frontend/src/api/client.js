const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

export async function apiGet(path) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    let message = `請求失敗（HTTP ${response.status}）`;
    try {
      const payload = await response.json();
      if (payload?.error?.message) {
        message = payload.error.message;
      }
    } catch {
      // 回應不是 JSON 時沿用預設訊息
    }
    throw new Error(message);
  }

  return response.json();
}

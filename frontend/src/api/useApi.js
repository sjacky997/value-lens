import { useCallback, useEffect, useState } from "react";

import { apiGet } from "./client.js";

/**
 * 簡單的 GET hook。path 為 null 時不會發請求。
 */
export function useApi(path) {
  const [state, setState] = useState({
    data: null,
    error: null,
    loading: Boolean(path),
  });

  const load = useCallback(() => {
    if (!path) {
      setState({ data: null, error: null, loading: false });
      return undefined;
    }

    let cancelled = false;
    setState((previous) => ({ ...previous, loading: true, error: null }));

    apiGet(path)
      .then((data) => {
        if (!cancelled) {
          setState({ data, error: null, loading: false });
        }
      })
      .catch((error) => {
        if (!cancelled) {
          setState({ data: null, error, loading: false });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [path]);

  useEffect(() => load(), [load]);

  return { ...state, reload: load };
}

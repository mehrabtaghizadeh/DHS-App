import { useState } from "react";
import { api } from "../utils/api";

type RequestFn<T = any> = () => Promise<T>;

export function useAsync<T = any>() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (fn: RequestFn<T>) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fn();
      return res;
    } catch (e: any) {
      setError(e?.response?.data?.message ?? e?.message ?? "Something went wrong");
      throw e;
    } finally {
      setLoading(false);
    }
  };

  const request = async (url: string, data?: any) => {
    return run(() => api.post(url, data));
  };

  return { loading, error, run, request };
}

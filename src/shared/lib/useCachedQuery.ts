import { useEffect, useState, useRef } from "react";

const queryCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 минут

export function useCachedQuery<T>(
  key: string,
  fetcher: () => Promise<T>,
  options?: { ttl?: number; enabled?: boolean }
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const isMounted = useRef(true);
  const isFetching = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (options?.enabled === false) return;

    const fetchData = async () => {
      const cached = queryCache.get(key);
      const ttl = options?.ttl || CACHE_TTL;

      if (cached && Date.now() - cached.timestamp < ttl) {
        if (isMounted.current) {
          setData(cached.data);
          setLoading(false);
        }
        return;
      }

      if (isFetching.current) return;
      isFetching.current = true;

      try {
        const result = await fetcher();
        if (isMounted.current) {
          setData(result);
          queryCache.set(key, { data: result, timestamp: Date.now() });
          setError(null);
        }
      } catch (err) {
        if (isMounted.current) {
          setError(err instanceof Error ? err : new Error("Unknown error"));
          console.error(`Query error for ${key}:`, err);
        }
      } finally {
        if (isMounted.current) {
          setLoading(false);
        }
        isFetching.current = false;
      }
    };

    fetchData();
  }, [key, fetcher, options?.enabled, options?.ttl]);

  return { data, loading, error };
}
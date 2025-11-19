// hooks/use-fetch.js
import { useState, useCallback } from "react";
import { toast } from "sonner";

/**
 * useFetch: a small helper that wraps an async callback (action)
 * Usage: const { loading, fn, data, error } = useFetch(myAsyncAction);
 * Then call: await fn(payload);
 */
export default function useFetch(cb) {
  const [data, setData] = useState(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // fn accepts a payload (or multiple args)
  const fn = useCallback(
    async (payload) => {
      setLoading(true);
      setError(null);

      try {
        // call the provided callback with the payload
        // if you want to support multiple args, pass an array and do cb(...payload)
        const response = await cb(payload);
        setData(response);
        return response;
      } catch (err) {
        setError(err);
        if (err?.message) toast.error(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [cb]
  );

  return { data, setData, loading, error, fn };
}

import { useRef, useCallback } from "react";

export function useSerializedApi() {
  const queueRef = useRef(Promise.resolve());

  const run = useCallback((apiFn) => {
    if (typeof apiFn !== "function") {
      throw new Error("run() expects a function returning a promise");
    }

    // Chain the new call to the queue
    const resultPromise = queueRef.current.then(() => apiFn());

    // Update queue (even if error occurs)
    queueRef.current = resultPromise.catch(() => {});

    return resultPromise;
  }, []);

  return { run };
}

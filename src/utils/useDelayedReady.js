import { useEffect, useState } from "react";

export function useDelayedReady(delay, dependencies) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(false);
    const timer = window.setTimeout(() => setIsReady(true), delay);

    return () => window.clearTimeout(timer);
  }, [delay, ...dependencies]);

  return isReady;
}

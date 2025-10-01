import { useAlgoliaSearch } from "@dxp-feed/algolia";
import { useEffect, useRef, useState } from "react";

export const useAlgoliaLoading = () => {
  const { status, ...rest } = useAlgoliaSearch();
  const counter = useRef({ count: 0, lastUpdated: Date.now() / 1000 });
  const [loading, setLoading] = useState<boolean>(true);

  function updateCounterHandler() {
    const prevState = counter.current;
    const newState = {
      count: prevState.count + 1,
      lastUpdated: Date.now() / 1000,
    };
    counter.current = newState;
    return { prevState, newState };
  }

  function loadingHandler() {
    if (status === "stalled") {
      const { prevState, newState } = updateCounterHandler();
      // Ignore millisecond updates for flicker.
      if (
        parseInt(String(newState.lastUpdated)) -
          parseInt(String(prevState.lastUpdated)) >
        2
      )
        setLoading(true);
    } else if (loading) setLoading(false);
  }

  useEffect(() => {
    loadingHandler();
  }, [status]);
  return {
    loading:
      loading || (rest.results.__isArtificial && rest.results.hits.length < 1),
    ...rest,
  };
};

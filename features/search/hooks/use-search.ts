import { useCallback, useRef } from "react";
import { useSearchStore } from "@/store/search-store";
import { searchStream } from "@/services/search-stream-service";
import { NodeStatus } from "@/types/search";

export function useSearch() {
  const abortControllerRef = useRef<AbortController | null>(null);
  const {
    setQuery,
    setIsStreaming,
    updateNode,
    setResults,
    setError,
    setSelectedPlace,
    resetNodes,
  } = useSearchStore();

  const search = useCallback(
    (query: string) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      abortControllerRef.current = new AbortController();
      const signal = abortControllerRef.current.signal;

      resetNodes();
      setQuery(query);
      setIsStreaming(true);
      setError(null);
      setResults([]);
      setSelectedPlace(null);

      searchStream({
        query,
        onNodeUpdate: (node: string, status: NodeStatus) => {
          updateNode(node, status);
        },
        onFinalResult: (data) => {
          setResults(data);
        },
        onError: (error) => {
          setError(error);
        },
        onComplete: () => {
          setIsStreaming(false);
        },
      }, signal);
    },
    [setQuery, setIsStreaming, setError, setResults, setSelectedPlace, updateNode, resetNodes]
  );

  const cancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsStreaming(false);
  }, [setIsStreaming]);

  return { search, cancel };
}

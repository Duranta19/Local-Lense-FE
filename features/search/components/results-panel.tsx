"use client";

import { ResultCard, ResultCardSkeleton } from "@/features/search/components/result-card";
import { StreamingStatus } from "@/features/search/components/streaming-status";
import { useSearchStore } from "@/store/search-store";
import { SearchX } from "lucide-react";

export function ResultsPanel() {
  const { results, isStreaming } = useSearchStore();

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="p-4 space-y-4">
        <StreamingStatus />

        {isStreaming && results.length === 0 && (
          <div className="space-y-4">
            <ResultCardSkeleton />
            <ResultCardSkeleton />
            <ResultCardSkeleton />
          </div>
        )}

        {!isStreaming && results.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <SearchX className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-semibold">No results yet</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Search for places to get started
            </p>
          </div>
        )}

        {results.map((place) => (
          <ResultCard key={place.id} place={place} />
        ))}
      </div>
    </div>
  );
}

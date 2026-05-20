"use client";

import { SearchBar } from "@/features/search/components/search-bar";
import { ResultsPanel } from "@/features/search/components/results-panel";
import { useSearchStore } from "@/store/search-store";

export function SearchPage() {
  const { results, isStreaming } = useSearchStore();
  const hasResults = results.length > 0 || isStreaming;

  return (
    <div className="flex flex-col h-screen w-full">
      {!hasResults && (
        <div className="flex-1 flex items-center justify-center">
          <SearchBar />
        </div>
      )}

      {hasResults && (
        <>
          <header className="my-4 flex items-center justify-center flex-shrink-0 px-4">
            <SearchBar />
          </header>

          <div className="flex-1 overflow-hidden mx-20 px-4 pb-4 min-h-0">
            <div className="h-full rounded-2xl border border-border/50 overflow-hidden bg-card/60 backdrop-blur-xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.15),0_0_0_1px_rgba(255,255,255,0.05)_inset]">
              <ResultsPanel />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

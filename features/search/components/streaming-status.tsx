"use client";

import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { NodeStatus } from "@/types/search";
import { useSearchStore } from "@/store/search-store";

const pipelineSteps = [
  { key: "intent_parser_node", label: "Parse" },
  { key: "location_resolver_node", label: "Location" },
  { key: "search_node", label: "Search" },
  { key: "final_result", label: "Results" },
];

export function StreamingStatus() {
  const { nodes, isStreaming, query } = useSearchStore();

  if (Object.keys(nodes).length === 0) return null;

  const stepStatuses = pipelineSteps.map((step) => {
    const s = nodes[step.key];
    return s || "pending";
  });

  const completedCount = stepStatuses.filter((s) => s === "completed").length;
  const hasActive = stepStatuses.some((s) => s === "active");
  const hasFailed = stepStatuses.some((s) => s === "failed");
  const isFinalResultComplete = nodes["final_result"] === "completed";

  let progress = (completedCount / pipelineSteps.length) * 100;
  if (hasActive && !hasFailed) {
    progress = ((completedCount + 0.5) / pipelineSteps.length) * 100;
  }
  if (isFinalResultComplete) {
    progress = 100;
  }

  return (
    <div className="px-3 py-2.5 bg-muted/30 rounded-xl">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-medium truncate">
          {isStreaming ? `Searching... "${query}"` : `"${query}"`}
        </p>
        <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">
          {completedCount}/{pipelineSteps.length}
        </span>
      </div>

      <div className="h-1 w-full rounded-full bg-muted overflow-hidden mb-2.5">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            hasFailed ? "bg-destructive" : "bg-green-500",
          )}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        {pipelineSteps.map((step, idx) => {
          const status = stepStatuses[idx];
          const isLast = idx === pipelineSteps.length - 1;

          return (
            <div key={step.key} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-0.5 flex-1">
                <div
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-medium transition-colors",
                    status === "completed" && "bg-green-500 text-white",
                    status === "active" && "bg-green-500/20 text-green-600",
                    status === "failed" && "bg-destructive/20 text-destructive",
                    status === "pending" && "bg-muted text-muted-foreground/50",
                  )}
                >
                  {status === "completed" ? (
                    <Check className="h-3 w-3" />
                  ) : status === "active" ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    idx + 1
                  )}
                </div>
                <span
                  className={cn(
                    "text-[10px] font-medium leading-none",
                    status === "active" && "text-green-600",
                    status === "completed" && "text-foreground",
                    status === "pending" && "text-muted-foreground/50",
                    status === "failed" && "text-destructive",
                  )}
                >
                  {step.label}
                </span>
              </div>
              {!isLast && (
                <div
                  className={cn(
                    "h-px flex-1 -mt-3 transition-colors",
                    status === "completed" ? "bg-green-500" : "bg-muted",
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

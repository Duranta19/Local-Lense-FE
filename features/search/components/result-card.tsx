"use client";

import { useState } from "react";
import { MapPin, Tag, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Place } from "@/types/search";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface ResultCardProps {
  place: Place;
}

function getConfidenceColor(confidence: number) {
  if (confidence >= 61) return "text-green-600 dark:text-green-400";
  if (confidence >= 21) return "text-amber-600 dark:text-amber-400";
  return "text-muted-foreground";
}

function getConfidenceBg(confidence: number) {
  if (confidence >= 61)
    return "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800";
  if (confidence >= 21)
    return "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800";
  return "bg-muted/50 border-border";
}

export function ResultCard({ place }: ResultCardProps) {
  const [expanded, setExpanded] = useState(false);
  const confidence = place.confidence_score ?? place.confidence ?? 0;
  const location = place.location || "N/A";
  const title = place.name || place.title || "Unknown";
  const confidenceColor = getConfidenceColor(confidence);
  const confidenceBg = getConfidenceBg(confidence);

  return (
    <Card
      className={cn(
        "cursor-pointer rounded-xl border transition-all duration-200 hover:shadow-sm",
        expanded && "shadow-sm",
      )}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary flex-shrink-0" />
              <h3 className="font-semibold text-base truncate">{title}</h3>
            </div>
            <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Tag className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">{place.category}</span>
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">{location}</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col items-end flex-shrink-0">
            <div
              className={cn(
                "flex items-center justify-center h-6 w-10 rounded-md border text-xs font-bold",
                confidenceColor,
                confidenceBg,
              )}
            >
              {confidence}
            </div>
            <span className="text-[14px] text-muted-foreground/60 mt-0.5 leading-none">
              Confidence Score
            </span>
          </div>
        </div>

        <AnimatePresence>
          {expanded && place.reasons.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pt-2 mt-2 border-t border-border/50">
                <p className="text-[10px] font-medium text-muted-foreground mb-1.5">
                  Why this match
                </p>
                <ul className="space-y-1">
                  {place.reasons.map((reason, i) => (
                    <li
                      key={i}
                      className="text-xs flex items-start gap-1.5 text-muted-foreground"
                    >
                      <span className="mt-1 h-1 w-1 rounded-full bg-primary flex-shrink-0" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {place.reasons.length > 0 && (
          <div className="flex items-center justify-center mt-1.5 text-muted-foreground/50">
            {expanded ? (
              <ChevronUp className="h-3 w-3" />
            ) : (
              <ChevronDown className="h-3 w-3" />
            )}
          </div>
        )}
      </div>
    </Card>
  );
}

export function ResultCardSkeleton() {
  return (
    <Card className="rounded-xl overflow-hidden">
      <div className="px-3 py-2.5 space-y-1.5">
        <div className="flex items-center gap-1.5">
          <Skeleton className="h-3.5 w-3.5 rounded" />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
    </Card>
  );
}

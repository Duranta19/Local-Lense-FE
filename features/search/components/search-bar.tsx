"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSearch } from "@/features/search/hooks/use-search";
import { useSearchStore } from "@/store/search-store";
import { AnimatePresence, motion } from "framer-motion";
import { Mic, Search, X } from "lucide-react";
import { useRef, useState } from "react";

const suggestions = [
  "best coffee near me",
  "cheap gym in dhanmondi",
  "quiet restaurant for couples",
  "rooftop bar with view",
];

export function SearchBar() {
  const { query, isStreaming } = useSearchStore();
  const { search } = useSearch();
  const [inputValue, setInputValue] = useState(query || "");
  const [prevQuery, setPrevQuery] = useState(query);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  if (query !== prevQuery) {
    setPrevQuery(query);
    if (query) {
      setInputValue(query);
    }
  }

  const handleSearch = () => {
    if (inputValue.trim()) {
      search(inputValue.trim());
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    search(suggestion);
    setShowSuggestions(false);
  };

  const handleClear = () => {
    setInputValue("");
    useSearchStore.getState().reset();
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full max-w-2xl">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
          placeholder="Search places, restaurants, cafes..."
          className="pl-12 pr-24 h-14 rounded-2xl text-base shadow-md border-border/50 focus-visible:ring-2 focus-visible:ring-primary/20"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {inputValue && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-xl"
              onClick={handleClear}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-9 w-9 rounded-xl"
          >
            <Mic className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            size="icon"
            className="h-9 w-9 rounded-xl"
            disabled={!inputValue.trim() || isStreaming}
            onClick={handleSearch}
          >
            <Search className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {showSuggestions && !isStreaming && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 right-0 mt-2 bg-card rounded-2xl shadow-lg border border-border/50 overflow-hidden z-50"
          >
            <div className="p-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className="w-full text-left px-4 py-3 rounded-xl hover:bg-accent transition-colors text-sm"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  <Search className="inline h-4 w-4 mr-3 text-muted-foreground" />
                  {suggestion}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { create } from "zustand";
import { SearchState, NodeStatus, Place } from "@/types/search";

interface SearchStore extends SearchState {
  setQuery: (query: string) => void;
  setIsStreaming: (isStreaming: boolean) => void;
  updateNode: (node: string, status: NodeStatus) => void;
  setResults: (results: Place[]) => void;
  setSelectedPlace: (place: Place | null) => void;
  setError: (error: string | null) => void;
  reset: () => void;
  resetNodes: () => void;
}

const initialState: SearchState = {
  query: "",
  isStreaming: false,
  nodes: {},
  results: [],
  selectedPlace: null,
  error: null,
};

export const useSearchStore = create<SearchStore>((set) => ({
  ...initialState,
  setQuery: (query) => set({ query }),
  setIsStreaming: (isStreaming) => set({ isStreaming }),
  updateNode: (node, status) =>
    set((state) => ({
      nodes: { ...state.nodes, [node]: status },
    })),
  setResults: (results) => set({ results }),
  setSelectedPlace: (selectedPlace) => set({ selectedPlace }),
  setError: (error) => set({ error }),
  reset: () => set(initialState),
  resetNodes: () => set({ nodes: {} }),
}));

export interface Place {
  id: string;
  name: string;
  title?: string;
  category: string;
  location: string | null;
  rating: number;
  distance: string;
  isOpen: boolean;
  confidence: number;
  confidence_score?: number;
  evidence: string[];
  reasons: string[];
  image?: string;
  lat: number;
  lng: number;
}

export type NodeStatus = "pending" | "active" | "completed" | "failed";

export interface StreamNode {
  node: string;
  status: NodeStatus;
}

export interface StreamEvent {
  node: string;
  status?: NodeStatus;
  data?: Place[];
}

export interface SearchState {
  query: string;
  isStreaming: boolean;
  nodes: Record<string, NodeStatus>;
  results: Place[];
  selectedPlace: Place | null;
  error: string | null;
}

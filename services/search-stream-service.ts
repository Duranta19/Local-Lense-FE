import { StreamEvent, NodeStatus, Place } from "@/types/search";

interface SearchStreamOptions {
  query: string;
  onNodeUpdate: (node: string, status: NodeStatus) => void;
  onFinalResult: (data: Place[]) => void;
  onError: (error: string) => void;
  onComplete: () => void;
}

function tryParseEvent(text: string): StreamEvent | null {
  const cleaned = text.trim();
  if (!cleaned) return null;

  const withoutData = cleaned.replace(/^data:\s*/, "");
  if (!withoutData) return null;

  try {
    return JSON.parse(withoutData);
  } catch {
    return null;
  }
}

export async function searchStream(
  options: SearchStreamOptions,
  signal: AbortSignal,
) {
  const { query, onNodeUpdate, onFinalResult, onError, onComplete } = options;

  try {
    console.log("[stream] starting request for:", query);

    const response = await fetch("/api/v1/query/stream", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
        "Cache-Control": "no-cache",
      },
      body: JSON.stringify({ query }),
      signal,
    });

    console.log("[stream] response status:", response.status);
    console.log("[stream] content-type:", response.headers.get("content-type"));

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error("No response body");
    }

    const decoder = new TextDecoder();
    let buffer = "";
    let chunkCount = 0;

    while (true) {
      const { done, value } = await reader.read();
      chunkCount++;

      console.log(`[stream] read #${chunkCount}, done: ${done}, bytes: ${value?.length || 0}`);

      if (done) {
        console.log("[stream] stream ended, buffer:", buffer);
        if (buffer.trim()) {
          const event = tryParseEvent(buffer);
          if (event) {
            console.log("[stream] final parsed event:", event);
            handleEvent(event, onNodeUpdate, onFinalResult);
          }
        }
        break;
      }

      const chunk = decoder.decode(value, { stream: true });
      console.log("[stream] raw chunk:", JSON.stringify(chunk));
      buffer += chunk;

      const segments = buffer.split(/\n\n/);
      buffer = segments.pop() || "";

      for (const segment of segments) {
        const event = tryParseEvent(segment);
        if (event) {
          console.log("[stream] parsed event:", event);
          handleEvent(event, onNodeUpdate, onFinalResult);
        } else {
          console.log("[stream] could not parse segment:", segment);
        }
      }
    }

    console.log("[stream] complete");
    onComplete();
  } catch (error) {
    console.error("[stream] error:", error);
    if (signal.aborted) return;
    onError(error instanceof Error ? error.message : "Unknown error occurred");
  }
}

function handleEvent(
  event: StreamEvent,
  onNodeUpdate: (node: string, status: NodeStatus) => void,
  onFinalResult: (data: Place[]) => void,
) {
  if (event.node === "final_result" && event.data) {
    onNodeUpdate("final_result", "completed");
    onFinalResult(event.data);
  } else if (event.node && event.status) {
    onNodeUpdate(event.node, event.status);
  }
}

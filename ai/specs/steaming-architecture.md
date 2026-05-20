# Streaming Architecture

## Flow

User Query
↓
searchStream()
↓
ReadableStream Parser
↓
Typed SSE Events
↓
Zustand Store
↓
React UI

---

# Event Types

## Node Update

```ts
{
  node: string;
  status: "pending" | "completed" | "failed";
}
```

## Final Result

```ts
{
  node: "final_result"
  data: Place[]
}
```

---

# Stream Parser

Responsibilities:

- buffer incomplete chunks
- split events safely
- decode UTF-8
- handle reconnects

---

# Abort Strategy

Every search request must:

- cancel previous request
- close previous stream
- reset transient state

Use AbortController.

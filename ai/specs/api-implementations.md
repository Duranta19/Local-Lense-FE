# API Implementation Specification

## Backend

Backend uses FastAPI with Server-Sent Events (SSE).

Frontend MUST support:

- streaming progress updates
- partial execution states
- final result events
- connection lifecycle handling
- abort/cancel
- retry logic

---

# Architecture

## API Style

- Event-driven
- Streaming-first
- Real-time updates

Do NOT use traditional request-response patterns for search.

Search requests stream progress incrementally.

---

# Transport

Use:

- fetch()
- ReadableStream
- TextDecoder

Do NOT use EventSource because POST requests are required.

---

# Endpoint Example

POST /search/stream

Request body:

```json
{
  "query": "best chinese restaurant near me"
}
```

Response content-type:

```txt
text/event-stream
```

---

# SSE Event Format

Each chunk:

```txt
data: {...json...}

```

Example:

```txt
data: {"node":"intent_parser_node","status":"completed"}

data: {"node":"search_node","status":"completed"}

data: {"node":"final_result","data":[...]}
```

---

# Frontend Responsibilities

Frontend must:

- parse streaming chunks
- update UI progressively
- display execution pipeline status
- display loading states
- render partial results
- handle disconnects gracefully

---

# Required Features

## Streaming Status UI

Display pipeline progress:

1. Intent Parsing
2. Location Resolution
3. Search
4. Validation
5. Scoring
6. Final Results

Each node should have:

- pending
- active
- completed
- failed

---

# State Management

Use Zustand.

Store:

- current query
- streaming state
- node statuses
- partial results
- final results
- errors
- connection state

---

# Service Layer

All streaming logic MUST live in:

```txt
src/services/search-stream-service.ts
```

Components must never parse SSE directly.

---

# Parsing Rules

Frontend must:

- accumulate stream chunks
- split by double newline
- extract "data:"
- safely JSON.parse
- ignore malformed chunks

---

# Required APIs

## searchStream()

Arguments:

```ts
{
  query: string;
}
```

Callbacks:

```ts
onNodeUpdate;
onFinalResult;
onError;
onComplete;
```

Must support AbortController.

---

# Error Handling

Handle:

- malformed JSON
- network disconnect
- timeout
- empty stream
- aborted requests

---

# UI Requirements

## During Stream

Show:

- animated pipeline
- loading skeletons
- streaming indicator

## Final Result

Render:

- place cards
- confidence score
- evidence
- reasons
- map markers

---

# Result Card Requirements

Each card displays:

- place title
- category
- location
- confidence score
- evidence indicators
- reasons list

---

# Confidence Score Rules

Color coding:

0-20:

- low confidence

21-60:

- medium confidence

61-100:

- high confidence

---

# Performance Rules

- Abort previous stream when new search starts
- Avoid duplicate renders
- Memoize heavy map rendering
- Use virtualization for large result lists

---

# UX Rules

- Streaming must feel instant
- First UI feedback under 300ms
- Show node progression visually
- Never freeze UI during stream

---

# Developer Rules

Never:

- parse SSE inside React components
- mix UI logic with transport logic
- call fetch directly inside components

Always:

- use service layer
- use typed events
- use centralized stream parser

# Frontend Architecture

## Principles

- Thin frontend
- Backend owns ranking and intelligence
- Frontend only renders state

---

## State

Local:

- component state

Global:

- Zustand

Server:

- React Query

---

## API

Never call APIs directly in components.
Use service layer.

Example:
services/search-service.ts

# API Rules

- Use streaming-first architecture
- Never use axios for SSE streams
- Use native fetch()
- Use AbortController
- All API logic goes into services/\*
- All event parsing must be centralized
- Use TypeScript interfaces
- Never parse streams inside components
- Components only consume state
- Handle malformed events safely
- Ignore invalid chunks gracefully

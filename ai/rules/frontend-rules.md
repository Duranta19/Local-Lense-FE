# Frontend Rules

## Stack

- Next.js App Router
- TypeScript strict mode
- Tailwind CSS
- shadcn/ui
- Zustand
- React Query

---

## Rules

- Use functional components only
- Prefer server components
- Use client components only when necessary
- Keep files under 250 lines
- Extract reusable logic into hooks
- Avoid prop drilling
- Mobile-first responsive design
- Use semantic HTML
- Never use inline CSS
- Use Tailwind utilities only
- Use loading skeletons
- Use optimistic UI when appropriate

---

## Folder Rules

- UI primitives go into components/ui
- Business components go into features/\*
- API logic goes into services/\*
- Global stores go into store/\*
- Shared types go into types/\*
- Hooks go into hooks/\*

---

## Naming

- kebab-case for files
- PascalCase for components
- camelCase for functions

---

## Performance

- Avoid unnecessary re-renders
- Lazy load heavy components
- Use dynamic imports for maps
- Memoize expensive computations

---

## Accessibility

- Keyboard navigation required
- Proper aria labels required
- Color contrast accessible

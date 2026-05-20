# Design System

## Core Philosophy

Design should feel:

- modern
- minimal
- fast
- intelligent
- spatial
- mobile-first

The interface should resemble:

- AI-native applications
- map-first experiences
- modern search products

Avoid:

- enterprise dashboard aesthetics
- crowded layouts
- excessive borders
- overly colorful UI

---

# UI Stack

## Primary UI Library

Use shadcn/ui as the canonical component system.

All base UI components must use:

- shadcn/ui
- Radix primitives
- Tailwind CSS

Never build primitive UI components from scratch unless necessary.

---

# Styling Rules

## Use

- Tailwind utility classes
- cn() helper
- tailwind-merge
- clsx

## Avoid

- inline styles
- CSS modules
- styled-components
- emotion
- custom CSS unless necessary

---

# Theme

## Style Direction

- soft modern UI
- subtle glassmorphism
- layered surfaces
- smooth shadows
- spacious layout

---

# Color System

Use semantic colors only.

Never hardcode random colors.

Use:

- primary
- secondary
- muted
- accent
- destructive
- border
- background
- foreground

from shadcn theme tokens.

---

# Radius

Use consistent rounded corners.

## Standard Radius

- cards → rounded-2xl
- buttons → rounded-xl
- dialogs → rounded-2xl
- inputs → rounded-xl
- sheets → rounded-2xl

Avoid sharp edges.

---

# Shadows

Use soft shadows only.

Preferred:

- shadow-sm
- shadow-md
- shadow-lg

Avoid:

- harsh shadows
- heavy neumorphism

---

# Typography

## Font Style

- bold prominent headings
- muted secondary text
- readable spacing
- strong hierarchy

## Typography Scale

### Headings

- page title → text-3xl font-bold
- section title → text-xl font-semibold
- card title → text-lg font-semibold

### Body

- standard → text-sm
- secondary → text-sm text-muted-foreground

---

# Spacing Rules

Use generous whitespace.

Preferred spacing:

- gap-4
- gap-6
- gap-8
- p-4
- p-6

Avoid cramped layouts.

---

# Component Rules

## Buttons

Use shadcn Button component.

Variants:

- default
- secondary
- outline
- ghost

Avoid custom button implementations.

---

## Cards

Use Card component for:

- place results
- search results
- summaries
- details

Cards should:

- feel elevated
- have subtle hover animations
- support loading skeletons

---

## Dialogs

Use:

- Dialog
- Sheet

Rules:

- mobile → Sheet preferred
- desktop → Dialog preferred

---

## Inputs

Use shadcn Input component.

Search input should:

- large touch area
- rounded-xl
- support icons
- support loading states

---

# Animation System

Use Framer Motion.

Animations should be:

- subtle
- fast
- smooth

Avoid:

- excessive bouncing
- long transitions
- distracting motion

---

# Motion Rules

Preferred:

- opacity transitions
- translateY
- scale hover
- smooth sheet transitions

Duration:

- 150ms–300ms

---

# Mobile First Rules

Primary target is mobile.

Requirements:

- thumb-friendly interactions
- bottom sheets
- sticky search
- large tap targets
- responsive spacing

---

# Search Experience

Search must feel:

- instant
- alive
- AI-native

Use:

- streaming indicators
- progressive loading
- skeletons
- optimistic transitions

---

# Loading States

Always use:

- Skeleton
- spinner
- pulse states

Never show blank screens.

---

# Map UI Rules

Map should:

- feel lightweight
- prioritize markers
- support smooth transitions
- support selected state

Avoid cluttered overlays.

---

# Confidence Score UI

Confidence scores should use semantic styling.

## Low Confidence

- muted/destructive styling

## Medium Confidence

- secondary/accent styling

## High Confidence

- primary styling

Use Badge component.

---

# Accessibility

All components must:

- support keyboard navigation
- support screen readers
- include aria labels
- maintain accessible contrast

---

# Dark Mode

Dark mode is required.

Use:

- next-themes
- shadcn theme tokens

Avoid separate dark mode styling systems.

---

# Component Organization

## UI Primitives

```txt
components/ui/*
```

## Feature Components

```txt
features/*/components/*
```

Never mix business logic into UI primitives.

---

# Preferred shadcn Components

Use these heavily:

- Button
- Input
- Card
- Badge
- Skeleton
- Dialog
- Sheet
- DropdownMenu
- ScrollArea
- Separator
- Tabs
- Tooltip
- Command

---

# Search Page Design

Desktop:

- left result panel
- right map
- sticky search bar

Mobile:

- fullscreen map
- draggable bottom sheet
- floating search

---

# UX Feel

The app should feel like:

- Google Maps meets Perplexity
- AI-native local discovery
- modern spatial search

NOT:

- admin dashboard
- CRUD application
- traditional directory website

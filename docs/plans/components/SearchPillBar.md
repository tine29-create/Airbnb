---
kind: component
component: SearchPillBar
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/KgDzCHDACTgd5dUPczSbgN/Assignment-2---Airbnb-UI-Kit--Community-?node-id=3313-4731
facts_complete: true
open_questions: 0
---

# SearchPillBar — Component Plan

## 1. Request and rules

- Requested work: Build a SearchPillBar component from Figma node 3313:4731 (Navigation search bar).
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file/node: KgDzCHDACTgd5dUPczSbgN / 3313:4731, read via facts file
- Target code/token baseline: current `src/tokens/tokens.css`
- Note: Figma node is not a Component Set/Component; it is a frame named "Navigation". The part name is **SearchPillBar** (chosen by student).

## 2. Component role and AI interpretation

| Item | Confirmed fact | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Horizontal search bar with 4 text segments + search icon | Decorative/presentational per Figma (labels + placeholders, no real input fields) | Pending |
| Clickable areas | 4 segments + search icon area are visually interactive | Each segment is a `<button>`; search icon area is a `<button>` | Pending |
| Click behavior | Not specified in Figma | `onFieldClick(field)` for segments, `onSearchClick` for search button | Pending |
| Keyboard/focus | Not specified in Figma | Native `<button>` Tab-navigable; `:focus-visible` outline | Pending |
| Disabled behavior | Not in Figma | No disabled state | Pending |

## 3. Existing components and change scope

- Same-role existing component: `Navigation` (variant `expanded-stays`) has a similar search bar layout embedded inside Navigation.
- Reason for new component: Student requests a standalone SearchPillBar extracted from the Navigation context.
- Files to create:
  - `src/components/SearchPillBar/SearchPillBar.tsx`
  - `src/components/SearchPillBar/SearchPillBar.css`
  - `src/components/SearchPillBar/SearchPillBar.stories.tsx`
  - `src/components/SearchPillBar/index.ts`
- No existing consumers affected.

## 4. Nested parts

No Figma instances of other kit components. The component uses two inline SVG assets from Figma:
- `imgLine11` — divider line (drawn inside this part from the Figma SVG)
- `imgGroup2` — search icon (drawn inside this part from the Figma SVG)

Confirmed absence of nested kit instances: The Figma node contains only text layers, divider lines, and the search icon group — no instances of other kit components.

## 5. Figma states and sizes

Single variant, single state:

| Figma node | Size | Description |
|---|---|---|
| 3313:4731 | 1280×62 | Base (only) variant — full search bar |

Structure (from Figma code):
- Root: `1280×62`, `flex row`, `gap: 1px`, `items-center`, `px: 6px`, `border: 1px solid #D3D3D3`, `rounded-full`
- 4 segments (each `flex: 1`, `px: 24px`, `py: 14px`, `flex-col`, `gap: 4px`):
  - Where: "Where" (12px Semibold #222222) + "Search destinations" (14px Regular #717171)
  - Check-in: "Check-in" (12px Semibold #222222) + "Add dates" (14px Regular #717171)
  - Check-out: "Check-out" (12px Semibold #222222) + "Add dates" (14px Regular #717171)
  - Who: "Who" (12px Semibold #222222) + "Add guests" (14px Regular #717171)
- 3 dividers between segments: `25×1` line SVG rotated 90°, in `25px` wide × `25px` tall centered containers
- Search icon: `48×48` SVG (imgGroup2)

Focus ring: Not in Figma. AI proposes `:focus-visible` outline `2px solid var(--color-primary)`, offset 2px, rounded.

## 6. Color/alpha/token mapping

| Element | Figma value | Primitive | Semantic | CSS value | Match |
|---|---|---|---|---|---|
| Root background | `#FFFFFF` | `--color-shade-01` | `--color-bg` | `var(--color-bg)` | ✓ |
| Root border | `#D3D3D3` | `--color-neutral-04` | `--color-track` | `var(--color-track)` | ✓ |
| Label text | `#222222` | `--color-shade-02` | `--color-text` | `var(--color-text)` | ✓ |
| Placeholder text | `#717171` | `--color-neutral-07` | `--color-text-secondary` | `var(--color-text-secondary)` | ✓ |
| Divider line | `#D3D3D3` | `--color-neutral-04` | `--color-track` | `var(--color-track)` | ✓ |
| Search button bg | `#FF385C` | `--color-primary-02` | `--color-primary` | `var(--color-primary)` | ✓ |
| Search icon stroke | `white` | `--color-shade-01` | `--color-on-primary` | `white` | ✓ |

Border role note: Figma variable for border is `Neutral 04: #D3D3D3`. Two semantic tokens share this value: `--color-track` and `--color-neutral-04`. The border role here is a container outline → `--color-track` is the best semantic match (used for borders/track lines).

Typography tokens:
- Labels: `font-family: var(--font-type-body-copy-12pt-semibold)`, `font-size: var(--text-type-body-copy-12pt-semibold)`, `font-weight: var(--font-weight-type-body-copy-12pt-semibold)`, `color: var(--color-text)`, `font-variation-settings: "wdth" 100`
- Placeholders: `font-family: var(--font-type-body-copy-14pt-regular)`, `font-size: var(--text-type-body-copy-14pt-regular)`, `font-weight: var(--font-weight-type-body-copy-14pt-regular)`, `color: var(--color-text-secondary)`, `font-variation-settings: "wdth" 100`

No shadow in Figma — none in CSS.

## 7. Original icon assets

| Asset | Figma node | Source | Size/color/stroke | Confirmed |
|---|---|---|---|---|
| imgLine11 (divider) | 3313:4731 | Figma SVG | 25×1, line stroke `#D3D3D3` | ✓ |
| imgGroup2 (search icon) | 3313:4731 | Figma SVG | 48×48, circle r=24 `#FF385C`, inner circle r=5.98611 stroke white 2.97222, line stroke white 2.97222 | ✓ |

SVG JSX for divider (preserving original geometry, using token color):
```jsx
<svg width="25" height="1" viewBox="0 0 25 1" fill="none" xmlns="http://www.w3.org/2000/svg">
  <line y1="0.5" x2="25" y2="0.5" stroke="var(--color-track)" />
</svg>
```

SVG JSX for search icon (preserving original geometry, using token color):
```jsx
<svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="24" r="24" fill="var(--color-primary)" />
  <circle cx="22.5" cy="22.5" r="5.98611" stroke="white" strokeWidth="2.97222" />
  <line x1="31.9492" y1="32.5508" x2="25.5852" y2="26.1869" stroke="white" strokeWidth="2.97222" />
</svg>
```

## 8. Public API

| Prop / Event | Type | Default | Behavior | Notes |
|---|---|---|---|---|
| `onSearchClick` | `() => void` | — | Fires when search icon button is clicked | |
| `onFieldClick` | `(field: SearchPillBarField) => void` | — | Fires when a segment is clicked; field = `"where" \| "checkin" \| "checkout" \| "who"` | |
| `className` | `string` | — | Additional CSS class on root | |
| Extends `HTMLAttributes<HTMLDivElement>` | — | — | Standard div attributes spread on root | |

## 9. Q&A

| Question ID | Item | Choices / Impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Source of truth when Figma and written spec disagree | Figma wins / Written spec wins | Figma wins (chosen in chat) | resolved |
| Q-02 | Component name (Figma node is "Navigation", not a Component) | SearchPillBar / NavigationSearch | SearchPillBar (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Root dimensions and styling | 1280×62 (plus border), white bg, `1px solid var(--color-track)`, rounded-full, flex row, gap 1px | `ai:check`, computed style | |
| Segment layout | 4 equal flex-1 segments, px 24px, py 14px, flex-col, gap 4px | computed style | |
| Typography | 12px/590 labels `var(--color-text)`, 14px/400 placeholders `var(--color-text-secondary)` | computed style | |
| Dividers | 3 dividers, 25px wide containers, 1px line rotated 90°, `var(--color-track)` | computed style + DOM | |
| Search icon | 48×48 SVG, `var(--color-primary)` bg, white strokes | DOM + computed style | |
| Click callbacks | `onSearchClick`, `onFieldClick` fire correctly | Storybook play with `fn()` | |
| Tab/focus | All 5 buttons tabbable, `:focus-visible` ring | Storybook play with Tab | |
| Commands pass | No errors | `pnpm ai:check SearchPillBar`, `pnpm typecheck`, `pnpm ds:guard` | |

## 11. User review

- Pending approval.

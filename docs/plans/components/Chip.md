---
kind: component
component: Chip
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=234-2560
facts_complete: true
open_questions: 0
---

# Chip — Implementation Plan (Revision 2: Map Variant)

> Revision 1: Selectable filter chip (toggle button with aria-pressed). Approved and implemented.
> Revision 2: Add a "map" variant — a non-interactive price label for map markers, with Viewed and Favorited states.

## 1. Request and applied rules

- Requested work: Add a Map variant to the existing Chip component from Figma node 234:2560 (Map Chips)
- Read common rules: `docs/ai-component-workflow.md` v1.0, R01–R09
- Read spec: `docs/ai-design-system-spec.md` v1.1 §§2–6,9
- Figma file · node · read time · cache: Airbnb UI Kit, node 234:2560, read by prompt hook 2026-12-09, cached facts file
- Target code · token version: current `src/tokens/tokens.css`

## 2. Component role and AI interpretation

| Item | Confirmed facts (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma name "Map Chips", price label "$99" with 6 states | Map price label — non-interactive visual indicator. Renders as `<div>` in map variant. | Confirmed: non-interactive label (chosen in chat) |
| Clickable area | N/A — non-interactive | Parent wraps in interactive element if needed | Confirmed |
| Click / select behavior | Selected and Pressed states look identical (dark bg, white text) | `pressed` prop controls the Selected visual. No built-in toggle in map variant. | Confirmed: reuse pressed prop (chosen in chat) |
| Keyboard / focus scope | No focus state in Figma | No focus ring in map variant (non-interactive div) | Confirmed by non-interactive choice |
| Disabled behavior | Not in Figma for map variant | No disabled state for map variant | AI interpretation, no Figma evidence |
| State combinations | Favorited shows heart icon alongside price | `favorited` is independent boolean, can combine with pressed/viewed | Confirmed: can combine (chosen in chat) |

## 3. Existing components and change scope

- Same-role existing component: Chip (revision 1, approved) — toggle button with `aria-pressed`
- Existing Chip API: `pressed`, `defaultPressed`, `onPressedChange`, `disabled`, `children`, `className`
- Existing Chip renders: `<button>` with `data-testid="ds-chip"`
- Modification needed: Add `variant="default" | "map"` prop. When `variant="map"`, render as `<div>` with map-specific styling and additional props (`viewed`, `favorited`).
- Files to modify:
  - `src/components/Chip/Chip.tsx` — add variant prop, conditional rendering, new props
  - `src/components/Chip/Chip.css` — add `.ds-chip--map` styles and state modifiers
  - `src/components/Chip/Chip.stories.tsx` — add map variant stories
  - `src/tokens/tokens.css` — add new tokens (via token plan, not manual edit)
- Existing default Chip behavior: unchanged. All revision 1 stories and tests remain valid.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| heart (frame) 16×16 in Favorited | imgHeart | 234:2554 Favorited | SVG asset | none — drawn inside this part from the Figma SVG | confirmed |

- The heart icon in the Favorited state is an SVG asset (imgHeart). It is rendered inline as JSX from the Figma SVG source.
- No other nested Figma instances found in any variant.

## 5. Figma states — full list

| Figma node / combo | Read basis | Event or persistent state | Target | Different from base | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 234:2559 Default (44×29) | facts file | Base render | Root `<div>` | — | No | Base CSS for map variant | ✓ |
| 234:2555 Hover (48×31) | facts file | CSS `:hover` | Slightly larger size | Size increases to 48×31 | No | CSS `:hover` padding/scale | ✓ |
| 234:2558 Pressed (44×29) | facts file | CSS `:active` or `pressed` prop | Dark bg, white text | bg: #222222, text: #FFFFFF | No | CSS `:active` + `[data-pressed="true"]` | ✓ |
| 234:2557 Selected (44×29) | facts file | `pressed` prop (persistent) | Dark bg, white text | bg: #222222, text: #FFFFFF | No | `[data-pressed="true"]` | ✓ |
| 234:2556 Viewed (44×29) | facts file | `viewed` prop (persistent) | Gray bg, gray border | bg: #EBEBEB, border: #B0B0B0 | No | `[data-viewed="true"]` | ✓ |
| 234:2554 Favorited (68×29) | facts file | `favorited` prop (persistent) | Heart icon appears | Heart SVG 16×16, gap 8px | Yes: heart SVG | `[data-favorited="true"]` | ✓ |

- Focus ring: Not present in Figma for map variant. No focus styles needed (non-interactive `<div>`).
- Pressed vs Selected: Visually identical in Figma (both dark bg, white text). Pressed = CSS `:active` interaction, Selected = persistent `pressed` prop.
- Hover: Size increases from 44×29 to 48×31. Implemented via CSS `:hover` padding adjustment.
- Favorited: Heart icon appears to the right of text with 8px gap. Can combine with any other state.
- Figma states not in code: Hover and Pressed(:active) are CSS pseudo-classes. Selected, Viewed, Favorited are data-attribute-driven.

## 6. Color · alpha · design token mapping

| Element / state | Figma value / alpha | primitive | semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Default bg | #FFFFFF ff | shade-01 | --color-bg | var(--color-bg) | ✓ | Same as rev 1 |
| Default text | #222222 ff | shade-02 | --color-text | var(--color-text) | ✓ | Same as rev 1 |
| Pressed/Selected bg | #222222 ff | shade-02 | --color-text | var(--color-text) | ✓ | Text color as bg (inverted) |
| Pressed/Selected text | #FFFFFF ff | shade-01 | --color-on-primary | var(--color-on-primary) | ✓ | On dark bg |
| Viewed bg | #EBEBEB ff | neutral-02 | --color-surface-viewed (NEW) | var(--color-surface-viewed) | ✓ | New semantic token needed |
| Viewed border | #B0B0B0 ff | neutral-06 | --color-image-placeholder | var(--color-image-placeholder) | ✓ | Existing token |
| Heart icon fill | #F6475F ff | primary-01 | --color-primary-hover | var(--color-primary-hover) | ✓ | Existing token, exact match |
| Shadow (all states) | #00000030, offset (0,1), radius 5, spread -363 | — | --shadow-elevation-02 (NEW) | var(--shadow-elevation-02) | ✓ | New layout token needed |

- New tokens required:
  1. `--color-surface-viewed: var(--color-neutral-02)` — semantic token for viewed chip background
  2. `--shadow-elevation-02: 0px 1px 2.5px rgba(0, 0, 0, 0.19)` — layout token for map chip shadow
- No primitives used directly in component CSS.
- Viewed bg #EBEBEB has no existing semantic match — new token confirmed by user (chosen in chat).

## 7. Source icons · assets

| asset / Figma node | Original file/vector path | Size · color · stroke | Appears in | Does not appear in | Confirmed |
|---|---|---|---|---|---|
| heart (imgHeart) 234:2554 | SVG from Figma: `<path d="M4.66667 2C2.826 2 1.33333 3.47733 1.33333 5.3C1.33333 6.77133 1.91667 10.2633 7.65867 13.7933C7.76152 13.8559 7.8796 13.889 8 13.889C8.1204 13.889 8.23848 13.8559 8.34133 13.7933C14.0833 10.2633 14.6667 6.77133 14.6667 5.3C14.6667 3.47733 13.174 2 11.3333 2C9.49267 2 8 4 8 4C8 4 6.50733 2 4.66667 2Z" fill="#F6475F"/>` | 16×16, fill: #F6475F (--color-primary-hover) | Favorited (234:2554) | Default, Hover, Pressed, Selected, Viewed | ✓ |

- Heart SVG: inline JSX in the component. White background rect removed (decorative, not part of icon geometry). Only the heart path is kept.
- The heart path geometry is preserved exactly from the Figma SVG source.

## 8. Public API

| prop / event | Basis | Default · allowed | Behavior | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `variant?: "default" \| "map"` | New map variant request | `"default"` | When "map": renders `<div>`, map styling, no built-in toggle | — | ✓ (chosen in chat) |
| `pressed?: boolean` | Selected state in map | `false` | In map variant: controls dark-bg Selected visual via `data-pressed` | — | ✓ (chosen in chat) |
| `viewed?: boolean` | Viewed state in map | `false` | Map variant only: gray bg + border via `data-viewed` | — | ✓ |
| `favorited?: boolean` | Favorited state in map | `false` | Map variant only: shows heart icon via `data-favorited` | — | ✓ |
| `children` | Figma text "$99" | — | Label content | — | ✓ |
| `className?: string` | Standard | — | Extra CSS classes | — | ✓ |
| Existing props | Rev 1 API | — | `defaultPressed`, `onPressedChange`, `disabled` work only in default variant | — | ✓ |

Implementation:
- `variant="default"` (or omitted): renders `<button>` (unchanged from rev 1)
- `variant="map"`: renders `<div>` with `data-testid="ds-chip"`, data attributes for states

## 9. Q&A

| ID | Item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 (rev 1) | Component name | Chip / Chips / FilterChip | Chip | resolved |
| Q-02 (rev 1) | Component role | Selectable filter / Clickable action / Display only | Selectable filter | resolved |
| Q-03 (rev 2) | Map variant: new component or extend Chip? | New MapChip / Variant of Chip | Variant of existing Chip (chosen in chat) | resolved |
| Q-04 (rev 2) | Map variant behavior | Button (selects marker) / Button (navigates) / Non-interactive label | Non-interactive label (chosen in chat) | resolved |
| Q-05 (rev 2) | Can Favorited combine with other states? | Yes / No (mutually exclusive) | Yes, they can combine (chosen in chat) | resolved |
| Q-06 (rev 2) | Viewed bg token (#EBEBEB) | New --color-surface-viewed / Reuse --color-surface-raised | New --color-surface-viewed (chosen in chat) | resolved |
| Q-07 (rev 2) | Shadow token (Elevation 02) | Add --shadow-elevation-02 / Use --shadow-sm | Add --shadow-elevation-02 (chosen in chat) | resolved |
| Q-08 (rev 2) | Heart icon color token | --color-primary-hover / New --color-favorite | --color-primary-hover (chosen in chat) | resolved |
| Q-09 (rev 2) | Selected state API in map variant | Reuse pressed prop / New selected prop | Reuse pressed prop (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default map state | White bg, #222 text, shadow, 44×29 pill, no border | `ai:check` computed style | — |
| Map Pressed/Selected | Dark bg (#222), white text, shadow | `ai:verify` data-pressed attribute | — |
| Map Viewed | Gray bg (#EBEBEB), gray border (#B0B0B0), shadow | `ai:verify` data-viewed attribute | — |
| Map Favorited | Heart icon visible, 16×16, #F6475F, 8px gap | `ai:verify` DOM check for SVG | — |
| Map Favorited + Selected | Dark bg + heart icon both present | Story render + DOM check | — |
| Map Hover | Slightly larger size on :hover | Playwright real pointer hover | — |
| Default Chip unchanged | All rev 1 stories pass, toggle behavior intact | `ai:verify` play functions | — |
| Tokens | New tokens present, no unused duplicates | `pnpm ds:guard` | — |
| Common rules | Type, token, guard checks | `pnpm typecheck`, `pnpm ds:guard` | — |

Required commands: `pnpm ai:check Chip`, `pnpm ai:verify Chip`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- User decisions rev 1: Name = Chip, Role = selectable filter toggle
- User decisions rev 2: Extend Chip with map variant, non-interactive label, favorited combines, new tokens for viewed bg / shadow / heart color, reuse pressed prop
- Approved revision: 1
- Conditions before implementation: plan approval for revision 2

---
kind: component
components: [Callout, CalloutIcon]
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=235-2641&m=dev
facts_complete: true
open_questions: 0
---

# Callout + CalloutIcon — Implementation Plan

> Figma part node 235:2641 (Callout) · Base size 349×86 · 2 variants
> Figma node 235:2613 (CalloutIcon) · House icon 32×32 · 1 variant

## 1. Request & rules

- **Request:** Implement the Callout component (2 variants: Property Highlight, Cancelation) and CalloutIcon from Figma + Storybook stories
- **Rules read:** `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- **Figma cache:** Callout node 235:2641, read via hook, fresh; CalloutIcon 235:2613, SVG from Property Highlight variant facts
- **Token baseline:** `src/tokens/tokens.css` as of this session

## 2. Component role & AI interpretation

### Callout

| Item | Fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma: 2 callout variants — informational highlights on listing/reservation pages | Display-only informational callout. Not interactive. | Confirmed in Q&A |
| Clickable areas | None in Figma | No click handlers. Root is a `<div>`, not a button. | Confirmed in Q&A |
| Keyboard/focus | No interactive elements | No focus management needed | Confirmed in Q&A |
| Disabled | Not in Figma | No disabled state | — |

### CalloutIcon

| Item | Fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma: house/building icon inside Property Highlight callout | Standalone icon component rendering the SVG house glyph | Confirmed in Q&A |
| Colors | Fill #F6D7DF, stroke #D03660 | Fixed brand colors (accent-01 fill, accent-02 stroke) | Confirmed in Q&A |

## 3. Existing components & change scope

- **No existing Callout or CalloutIcon** in `src/components/`
- **Files to create:**
  - `src/components/CalloutIcon/CalloutIcon.tsx`
  - `src/components/CalloutIcon/CalloutIcon.css`
  - `src/components/CalloutIcon/CalloutIcon.stories.tsx`
  - `src/components/CalloutIcon/index.ts`
  - `src/components/Callout/Callout.tsx`
  - `src/components/Callout/Callout.css`
  - `src/components/Callout/Callout.stories.tsx`
  - `src/components/Callout/index.ts`
- **No existing consumers** — new components

## 4. Nested parts

| Figma instance | Original | Figma variant | Found in | Kit component and props | Status |
|---|---|---|---|---|---|
| Callout Icons (235:2614) | CalloutIcon (235:2613) | default | Property Highlight | CalloutIcon { } (created in this plan) | confirmed |

- CalloutIcon is a separate component with its own files (`src/components/CalloutIcon/`). Callout imports and renders it inside the Property Highlight variant.
- Cancelation variant has no icon.

## 5. Figma states × sizes

### Callout

| Node ID / Variant | Size | Structure | Different from base | Icons | Code link |
|---|---|---|---|---|---|
| 235:2640 Property Highlight | 349×86 | White bg, border #DDD, rounded 12px, padding 24px, gap 8px. Text (bold + regular) + icon right | Base variant | CalloutIcon | base code |
| 235:2639 Cancelation | 361×165 | White bg, border #DDD, rounded 12px, padding 24px, gap 24px. Title "Your reservation", image placeholder (108×72, #DDD, rounded 12px), status "CANCELED" (#C13515), property name, reservation code | Wider, taller, complex layout, image placeholder, danger text | none | variant file |

### CalloutIcon

| Node ID | Size | Structure | Notes |
|---|---|---|---|
| 235:2613 (from 235:2640) | 32×32 container, SVG ~30.88×30.39 | House shape: pink fill, dark pink strokes | Only appears in Property Highlight |

- **Focus ring:** Not needed — no interactive elements in either component.
- **Figma states not present:** hover, active, disabled, focus — none in Figma for these components.

## 6. Color · alpha · token mapping

### Callout

| Element | Figma value | Primitive | Semantic | CSS value | Match |
|---|---|---|---|---|---|
| Root border | #DDDDDD | neutral-03 | --color-border | var(--color-neutral-03) | ✓ existing |
| Root background | #FFFFFF | shade-01 | --color-bg | var(--color-shade-01) | ✓ existing |
| Body text | #222222 | shade-02 | --color-text | var(--color-shade-02) | ✓ existing |
| "CANCELED" text | #C13515 | error-02 | --color-danger | var(--color-error-02) | ✓ existing |
| Image placeholder bg | #DDDDDD | neutral-03 | --color-border | var(--color-neutral-03) | ✓ existing |

### CalloutIcon

| Element | Figma value | Primitive | Semantic | CSS value | Match |
|---|---|---|---|---|---|
| House fill | #F6D7DF | accent-01 | — (brand color) | var(--color-accent-01) | ✓ existing |
| House stroke | #D03660 | accent-02 | — (brand color) | var(--color-accent-02) | ✓ existing |

- No new tokens needed — all colors map to existing tokens.
- CalloutIcon uses primitive accent tokens directly (brand-specific icon, not a semantic role).

## 7. SVG assets

| Asset | Source | Size | Appears in | Handling |
|---|---|---|---|---|
| House icon (imgGroup1) | Figma SVG from 235:2640 | viewBox 0 0 30.8792 30.3859 | Property Highlight | Inline SVG in CalloutIcon. Fill: accent-01, stroke: accent-02 |

- SVG preserved as-is from Figma: original geometry, fill, stroke, stroke-width, mask.
- CalloutIcon renders it at 32×32 (container size), SVG stretches to fill via `width="100%" height="100%"`.

## 8. Public API

### CalloutIcon

| Prop | Type | Default | Notes |
|---|---|---|---|
| className | `string` | — | Extra CSS classes |

- Fixed size: 32×32 (matches Figma container).
- Fixed colors: accent-01 fill, accent-02 stroke.

### Callout

| Prop | Type | Default | Notes |
|---|---|---|---|
| variant | `"propertyHighlight" \| "cancelation"` | `"propertyHighlight"` | Controls layout |
| children | `ReactNode` | — | Text content (Property Highlight: rich text with bold spans) |
| imageUrl | `string` | — | Cancelation: property image URL |
| imageAlt | `string` | `""` | Cancelation: image alt text |
| title | `string` | — | Cancelation: heading text |
| status | `string` | — | Cancelation: status label (e.g. "CANCELED") |
| propertyName | `string` | — | Cancelation: property name |
| reservationCode | `string` | — | Cancelation: reservation code |
| className | `string` | — | Extra CSS classes |

## 9. Q&A

| ID | Question | Answer | Status |
|---|---|---|---|
| Q-01 | Second component (235:2613) identity | CalloutIcon — the house icon used inside Callout (chosen in chat) | resolved |
| Q-02 | Component name | Callout — singular form (chosen in chat) | resolved |
| Q-03 | Property Highlight text API | children — flexible JSX content (chosen in chat) | resolved |
| Q-04 | Cancelation gray rectangle | Image placeholder — optional imageUrl prop (chosen in chat) | resolved |
| Q-05 | CalloutIcon as separate component | Yes — separate component with its own files (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Both Callout variants render at source dimensions | Match Figma sizes (349×86, 361×165) | Storybook visual + computed style | ai:verify |
| Color tokens match Figma | Exact values | Computed style comparison | ai:check |
| CalloutIcon renders correct SVG | House icon with accent-01 fill, accent-02 stroke | DOM + visual | ai:verify |
| Cancelation image placeholder | 108×72, #DDD bg, rounded 12px; shows image when imageUrl provided | Computed style | ai:check |
| "CANCELED" text uses danger color | --color-danger (#C13515) | Computed style | ai:check |
| Matrix story shows all variants | Both Callout variants + CalloutIcon side by side | Storybook visual | — |
| Type check | No errors | `pnpm typecheck` | exit 0 |
| Guard rules | No violations | `pnpm ds:guard` | exit 0 |
| AI check | Pass | `pnpm ai:check Callout` + `pnpm ai:check CalloutIcon` | exit 0 |
| AI verify | Pass | `pnpm ai:verify Callout` + `pnpm ai:verify CalloutIcon` | exit 0 |

## 11. User review

- User decisions: name=Callout, text=children, image=placeholder, 2nd=CalloutIcon
- Approved revision: —

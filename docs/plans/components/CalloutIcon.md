---
kind: component
component: CalloutIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=235-2613&m=dev
facts_complete: true
open_questions: 0
---

# CalloutIcon — Implementation Plan (Revision 1)

> Figma part node 235:2613 · Base size 32×32 · 3 variants (Diamond, Tags, Clock)
> Updates the existing CalloutIcon component (previously only Diamond)

## 1. Request & rules

- **Request:** Implement all 3 CalloutIcon variants from Figma + update Storybook stories
- **Rules read:** `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- **Figma cache:** node 235:2613, read via hook, fresh; facts file + 2 variant files read
- **Token baseline:** `src/tokens/tokens.css` as of this session
- **Existing plan:** `docs/plans/components/Callout.md` revision 2 (approved) — covers Callout + initial CalloutIcon (Diamond only)

## 2. Component role & AI interpretation

| Item | Fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma: 3 decorative icon variants inside callout highlights | Display-only decorative icon. Not interactive. | Confirmed decorative |
| Clickable areas | None in Figma | No click handlers. Root is `<div>`, not a button. | Confirmed |
| Keyboard/focus | No interactive elements | No focus management needed | Confirmed |
| Disabled | Not in Figma | No disabled state | — |
| Variant names | Type=Diamond, Type=Tags, Type=Clock | API values: `"diamond" \| "tags" \| "clock"` | Confirmed in Q&A |

## 3. Existing components & change scope

- **Existing CalloutIcon** at `src/components/CalloutIcon/` — Diamond variant only (inline SVG)
- **Existing consumer:** `Callout` imports `<CalloutIcon />` for Property Highlight variant
- **Files to modify:**
  - `src/components/CalloutIcon/CalloutIcon.tsx` — add `type` prop, 3 inline SVGs
  - `src/components/CalloutIcon/CalloutIcon.stories.tsx` — add variant stories
- **No CSS changes needed** — existing `.ds-callout-icon` class handles 32×32 sizing
- **No changes to Callout** — it uses `<CalloutIcon />` with default (diamond) type

## 4. Nested parts

- No nested Figma instances. Each variant is a standalone SVG drawn inside this part.
- Confirmed absence: the 3 icon illustrations (imgGroup1, imgGroup2, imgGroup3) are SVG assets rendered directly by CalloutIcon, not instances of other kit components.

## 5. Figma states × sizes

| Node ID / Variant | Size | Structure | Different from base | Icons | Code link |
|---|---|---|---|---|---|
| 235:2578 Type=Diamond | 32×32 | Container 32×32, inner SVG ~30.88×30.39 at offset (0.63, 1.1) | Base variant | imgGroup1 (house) | facts file |
| 235:2602 Type=Tags | 32×32 | Container 32×32, inner SVG ~33.16×31.43 at offset (-0.58, 0.29) | Different SVG, different inner size/offset | imgGroup2 (overlapping tags) | variant file |
| 235:2611 Type=Clock | 32×32 | Container 32×32, inner SVG 32×32 at offset (0, 0) | Different SVG, full-size inner | imgGroup3 (clock face) | variant file |

- **Focus ring:** Not needed — purely decorative, aria-hidden.
- **Extra layers:** "Group 2" (Tags) and "Group 3" (Clock) are the SVG container groups that define the icon shapes — they are the icon illustrations themselves, not focus rings or overlays.
- **Figma states not present:** hover, active, disabled, focus — none in Figma.

## 6. Color · alpha · token mapping

All 3 variants use the same colors:

| Element | Figma value | Primitive | Semantic | CSS value | Match |
|---|---|---|---|---|---|
| Diamond house fill | #F6D7DF | accent-01 | — (brand) | var(--color-accent-01) | ✓ existing |
| Diamond house stroke | #D03660 | accent-02 | — (brand) | var(--color-accent-02) | ✓ existing |
| Tags tag fill (outer) | #FFFFFF | shade-01 | — (brand) | var(--color-shade-01) | ✓ existing |
| Tags tag stroke | #D03660 | accent-02 | — (brand) | var(--color-accent-02) | ✓ existing |
| Tags tag fill (inner) | #F6D7DF | accent-01 | — (brand) | var(--color-accent-01) | ✓ existing |
| Tags circle stroke | #D03660 | accent-02 | — (brand) | var(--color-accent-02) | ✓ existing |
| Clock circle fill | #FFFFFF | shade-01 | — (brand) | var(--color-shade-01) | ✓ existing |
| Clock circle stroke | #D03660 | accent-02 | — (brand) | var(--color-accent-02) | ✓ existing |
| Clock sector fill | #F6D7DF | accent-01 | — (brand) | var(--color-accent-01) | ✓ existing |
| Clock hand stroke | #D03660 | accent-02 | — (brand) | var(--color-accent-02) | ✓ existing |

- No new tokens needed — all colors map to existing accent-01, accent-02, shade-01.

## 7. SVG assets

| Asset | Source | Size | Appears in | Handling |
|---|---|---|---|---|
| imgGroup1 (house) | Figma SVG | viewBox 0 0 30.8792 30.3859 | Diamond | Inline SVG, converted to JSX |
| imgGroup2 (tags) | Figma SVG | viewBox 0 0 33.2441 31.8723 | Tags | Inline SVG, converted to JSX |
| imgGroup3 (clock) | Figma SVG | viewBox 0 0 32 32 | Clock | Inline SVG, converted to JSX |

- All SVGs preserve original geometry, fills, strokes, stroke-widths, masks from Figma.
- Colors replaced with CSS custom properties (accent-01, accent-02, shade-01).
- Each SVG renders at `width="100%" height="100%"` inside the 32×32 container.

## 8. Public API

| Prop | Type | Default | Notes |
|---|---|---|---|
| type | `"diamond" \| "tags" \| "clock"` | `"diamond"` | Controls which icon variant renders |
| className | `string` | — | Extra CSS classes (inherited from HTMLAttributes) |

- Fixed size: 32×32 (matches Figma container, existing CSS).
- `aria-hidden="true"` — purely decorative.
- `data-testid="ds-callout-icon"` — for testing.

## 9. Q&A

| ID | Question | Answer | Status |
|---|---|---|---|
| Q-01 | Tags variant role/name | "Tags" — keep Figma name (chosen in chat) | resolved |
| Q-02 | Clock variant role/name | "Clock" — keep Figma name (chosen in chat) | resolved |
| Q-03 | Interaction behavior | Purely decorative — no hover/click (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 3 variants render at 32×32 | Match Figma sizes | Storybook visual + computed style | ai:verify |
| Color tokens match Figma | Exact values | Computed style comparison | ai:check |
| Each variant shows correct SVG | Diamond=house, Tags=tags, Clock=clock | DOM + visual | ai:verify |
| Default type renders Diamond | Backward compatible with existing Callout | Storybook visual | — |
| Type check | No errors | `pnpm typecheck` | exit 0 |
| Guard rules | No violations | `pnpm ds:guard` | exit 0 |
| AI check | Pass | `pnpm ai:check CalloutIcon` | exit 0 |
| AI verify | Pass | `pnpm ai:verify CalloutIcon` | exit 0 |

## 11. User review

- User decisions: variant names = Tags/Clock (Figma names), purely decorative
- Approved revision: —

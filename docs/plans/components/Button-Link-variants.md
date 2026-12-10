---
kind: component
components: [Button, Link]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=238-2188
facts_complete: true
open_questions: 0
---

# Button (secondary + tertiary) and Link Implementation Plan

> Covers `variant="secondary"` and `variant="tertiary"` of Button, plus the Link component update.
> Button primary is already implemented (see Button-primary.md, status: approved).

## 1. Request and Rules

- **Requested work:** Implement 3 Figma designs — Button secondary (238:2188), Button tertiary (238:2256), Link (238:2309) — and update Storybook
- **Read common rules:** `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- **Figma files/nodes/cache:**
  - Button secondary: 238:2188, cached today
  - Button tertiary: 238:2256, cached today
  - Link: 238:2309, cached today
- **Target code/tokens version:** Current Button.tsx, Link.tsx, tokens.css

## 2. Component Role and AI Interpretation

### Button secondary
| Item | Confirmed Facts (Source) | AI Interpretation | User Confirmation |
|---|---|---|---|
| Role | Secondary action button, solid dark bg | Visual variant of existing Button | Confirmed |
| Clickable area | Full bounds (520×47 or 91×48) | Standard `<button>` | Confirmed |
| Click action | onClick callback | Native button | Confirmed |
| Focus | Border 1px #D3D3D3 around button | :focus-visible border | Confirmed (same as primary) |
| Disabled | bg #DDDDDD, no interaction | Native disabled | Confirmed |
| Loading | Ellipsis dots, bg #DDDDDD | Replace children with SVG | Confirmed |
| Icon support | Camera alt 16×16 white SVG when Icon=On | hasIcon=true shows icon slot | Confirmed |

### Button tertiary
| Item | Confirmed Facts (Source) | AI Interpretation | User Confirmation |
|---|---|---|---|
| Role | Tertiary action button, border + transparent bg | Visual variant of existing Button | Confirmed |
| Clickable area | Full bounds (520×47 or 91×48) | Standard `<button>` | Confirmed |
| Click action | onClick callback | Native button | Confirmed |
| Focus | Border 1px #D3D3D3 around button | :focus-visible border | Confirmed |
| Disabled | bg #DDDDDD, text #FFFFFF | Native disabled | Confirmed |
| Loading | Ellipsis dots, bg #DDDDDD | Replace children with SVG | Confirmed |
| Icon support | Skipped — Figma icon was PNG, not SVG | hasIcon ignored for tertiary for now | Confirmed (chosen in chat) |

### Link
| Item | Confirmed Facts (Source) | AI Interpretation | User Confirmation |
|---|---|---|---|
| Role | Text link to navigate | Existing `<a>` component | Confirmed |
| Subtle Link | Dark text #222, underlined (sm only) | variant="subtle" | Confirmed (chosen in chat) |
| Legal Link | Blue text #004CC4, underlined | variant="legal" | Confirmed (chosen in chat) |
| Focus | Border 2px around text | :focus-visible outline | Confirmed |
| Icon (Medium) | Keyboard arrow right 16×16 | hasIcon prop | Confirmed |

## 3. Existing Components and Change Scope

### Button
- **Existing:** `src/components/Button/Button.tsx`, `.css`, `.stories.tsx`
- **Props:** variant (primary/secondary/outline/tertiary), size (l/m/s), hasIcon, loading
- **Size mapping (chosen in chat):** Figma Full Width → "l", Small → "s"
- **Files to change:**
  - `Button.css` — update `.ds-button--secondary` and `.ds-button--tertiary` styles
  - `Button.stories.tsx` — add per-variant stories with play functions
- **No change to:** Button.tsx (API already supports all needed props), outline/tertiary TSX

### Link
- **Existing:** `src/components/Link/Link.tsx`, `.css`, `.stories.tsx`
- **Props:** variant (default/inline), size (sm/md), disabled, external
- **Variant rename (chosen in chat):** default → "subtle", inline → "legal"
- **Files to change:**
  - `Link.tsx` — rename variant types
  - `Link.css` — update colors, underline rules, add icon support
  - `Link.stories.tsx` — update stories for new variant names

## 4. Nested Parts

No nested kit components. The loading ellipsis and icons are drawn inside each part from Figma SVGs.

- Button secondary icon: Camera alt SVG (16×16, white fill) — drawn inside this part
- Button loading ellipsis: Same SVG as primary (36×8, 3 dots)
- Link icon: Keyboard arrow right SVG (16×16, stroke #222222) — drawn inside this part

## 5. Figma States × Sizes — Full List

### Button Secondary

| Node | State × Size | Dimensions | Event/State | Diff from Base | Icon | CSS | Status |
|---|---|---|---|---|---|---|---|
| 238:2189 | Default, Full Width | 520×47 | Base | bg #222222, text #FFF | Off | `.ds-button--secondary.ds-button--l` | ✓ |
| 238:2223 | Default, Small | 91×48 | Base | bg #222222, text #FFF | Off | `.ds-button--secondary.ds-button--s` | ✓ |
| 238:2203 | Default, Full Width, Icon=On | 520×47 | Base | + Camera 16×16 | On | `.ds-button--secondary.ds-button--hasicon` | ✓ |
| 238:2191 | Hover, Full Width | 520×47 | :hover | bg #222222 (same) | Off | `:hover` | ✓ |
| 238:2225 | Hover, Small | 91×48 | :hover | bg #222222 (same) | Off | `:hover` | ✓ |
| 238:2193 | Pressed, Full Width | 488×47 | :active | bg #222222 (same) | Off | `:active` | ✓ |
| 238:2227 | Pressed, Small | 91×48 | :active | bg #222222 (same) | Off | `:active` | ✓ |
| 238:2237 | Focus, Full Width | 528×55 | :focus-visible | border #D3D3D3 | Off | `:focus-visible` | ✓ |
| 238:2253 | Focus, Small | 99×56 | :focus-visible | border #D3D3D3 | Off | `:focus-visible` | ✓ |
| 238:2195 | Disabled, Full Width | 488×47 | :disabled | bg #DDDDDD | Off | `:disabled` | ✓ |
| 238:2229 | Disabled, Small | 91×48 | :disabled | bg #DDDDDD | Off | `:disabled` | ✓ |
| 238:2197 | Loading, Full Width | 520×47 | aria-busy | bg #DDDDDD + dots | — | `[aria-busy]` | ✓ |
| 238:2231 | Loading, Small | 84×48 | aria-busy | bg #DDDDDD + dots | — | `[aria-busy]` | ✓ |

### Button Tertiary

| Node | State × Size | Dimensions | Event/State | Diff from Base | Icon | CSS | Status |
|---|---|---|---|---|---|---|---|
| 238:2271 | Default, Full Width | 520×47 | Base | border #222, text #222, bg transparent | Off | `.ds-button--tertiary.ds-button--l` | ✓ |
| 238:2273 | Default, Small | 91×48 | Base | border #222, text #222 | Off | `.ds-button--tertiary.ds-button--s` | ✓ |
| 238:2275 | Hover, Full Width | 520×47 | :hover | bg rgba(34,34,34,0.05) | Off | `:hover` | ✓ |
| 238:2277 | Hover, Small | 91×48 | :hover | bg rgba(34,34,34,0.05) | Off | `:hover` | ✓ |
| 238:2279 | Pressed, Full Width | 489×47 | :active | bg rgba(34,34,34,0.05) | Off | `:active` | ✓ |
| 238:2281 | Pressed, Small | 91×48 | :active | bg rgba(34,34,34,0.05) | Off | `:active` | ✓ |
| 238:2294 | Focus, Full Width | 520×47 | :focus-visible | border #D3D3D3 | Off | `:focus-visible` | ✓ |
| 238:2283 | Focus, Small | 91×48 | :focus-visible | border #D3D3D3 | Off | `:focus-visible` | ✓ |
| 238:2257 | Disabled, Full Width | 520×47 | :disabled | bg #DDDDDD, text #FFF | Off | `:disabled` | ✓ |
| 238:2307 | Disabled, Small | 91×48 | :disabled | bg #DDDDDD | Off | `:disabled` | ✓ |
| 238:2259 | Loading, Full Width | 520×47 | aria-busy | bg #DDDDDD + dots | — | `[aria-busy]` | ✓ |
| 238:2265 | Loading, Small | 84×47 | aria-busy | bg #DDDDDD + dots | — | `[aria-busy]` | ✓ |

### Link

| Node | State × Size × Type | Dimensions | Event/State | Diff from Base | Icon | CSS | Status |
|---|---|---|---|---|---|---|---|
| 238:2310 | Default, Small, Subtle | 33×14 | Base | text #222, underline, 12px | Off | `.ds-link--subtle.ds-link--sm` | ✓ |
| 238:2325 | Default, Medium, Subtle | 83×17 | Base | text #222, no underline, 14px | Off | `.ds-link--subtle.ds-link--md` | ✓ |
| 238:2329 | Default, Small, Legal | 100×14 | Base | text #004CC4, underline, 12px | Off | `.ds-link--legal.ds-link--sm` | ✓ |
| 238:2314 | Default, Medium, Subtle, Icon=On | 97×17 | Base | + arrow 16×16 | On | `.ds-link--hasicon` | ✓ |
| 238:2312 | Focus, Small, Subtle | 37×18 | :focus-visible | border #222 | Off | `:focus-visible` | ✓ |
| 238:2327 | Focus, Medium, Subtle | 90×21 | :focus-visible | border #222 | Off | `:focus-visible` | ✓ |
| 238:2331 | Focus, Small, Legal | 104×18 | :focus-visible | border #004CC4 | Off | `:focus-visible` | ✓ |

- **Focus ring scope:** 2px border around text (border color = text color)
- **States not in Figma:** Hover/Active for Link — keeping existing code behavior (hover → underline, active → darker)
- **Failed reads:** Tertiary icon (imgIcons) was PNG, not SVG — icon skipped for tertiary

## 6. Color / Alpha / Token Mapping

### Button Secondary

| Element / State | Figma Value | Primitive | Semantic | CSS Value | Match |
|---|---|---|---|---|---|
| Default bg | #222222 | shade-02 | --color-text | `var(--color-text)` | ✓ |
| Text | #FFFFFF | shade-01 | --color-on-primary | `var(--color-on-primary)` | ✓ |
| Focus border | #D3D3D3 | neutral-04 | --color-border-strong | `var(--color-border-strong)` | ✓ (AI proposal, chosen in chat) |
| Disabled/Loading bg | #DDDDDD | neutral-03 | --color-border | `var(--color-border)` | ✓ |
| Disabled/Loading text | #FFFFFF | shade-01 | --color-on-primary | `var(--color-on-primary)` | ✓ |

### Button Tertiary

| Element / State | Figma Value | Primitive | Semantic | CSS Value | Match |
|---|---|---|---|---|---|
| Default border | #222222 | shade-02 | --color-text | `var(--color-text)` | ✓ |
| Default text | #222222 | shade-02 | --color-text | `var(--color-text)` | ✓ |
| Hover/Pressed bg | rgba(34,34,34,0.05) | shade-02 @ 5% | — | `color-mix(in srgb, var(--color-text) 5%, transparent)` | AI proposal — no exact semantic token |
| Focus border | #D3D3D3 | neutral-04 | --color-border-strong | `var(--color-border-strong)` | ✓ (AI proposal) |
| Disabled bg | #DDDDDD | neutral-03 | --color-border | `var(--color-border)` | ✓ |
| Disabled text | #FFFFFF | shade-01 | --color-on-primary | `var(--color-on-primary)` | ✓ |
| Loading bg | #DDDDDD | neutral-03 | --color-border | `var(--color-border)` | ✓ |

### Link

| Element / State | Figma Value | Primitive | Semantic | CSS Value | Match |
|---|---|---|---|---|---|
| Subtle text | #222222 | shade-02 | --color-text | `var(--color-text)` | ✓ |
| Legal text | #004CC4 | link | --color-info | `var(--color-info)` | ✓ |
| Subtle focus border | #222222 | shade-02 | --color-text | `var(--color-text)` | ✓ |
| Legal focus border | #004CC4 | link | --color-info | `var(--color-info)` | ✓ |

- **Hover bg for tertiary:** `rgba(34,34,34,0.05)` = shade-02 at 5% opacity. No existing semantic token. Propose using `color-mix(in srgb, var(--color-text) 5%, transparent)` to derive it from the semantic token.
- **Focus border #D3D3D3:** Maps to --color-border-strong (value #D3D3D3 = neutral-04). AI proposal — same value, role is "focus ring border".

## 7. Source Icons / Assets

| Asset | Source | Size / Color | Appears In | Confirmed |
|---|---|---|---|---|
| imgEllipses (loading dots) | Figma SVG | 36×8, #EBEBEB + white | All loading states | ✓ |
| imgCameraAlt (secondary icon) | Figma SVG | 16×16, white fill | Secondary Icon=On states | ✓ |
| imgKeyboardArrowRight (link icon) | Figma SVG | 16×16, stroke #222 | Link Medium Icon=On | ✓ |
| imgIcons (tertiary icon) | PNG (read failed) | 24×24 | Tertiary Icon=On | ✗ — skipped |

## 8. Public API and Behavior

### Button (no TSX changes needed)
| Prop | Existing | Values | Notes |
|---|---|---|---|
| variant | ✓ | primary/secondary/outline/tertiary | No change |
| size | ✓ | l/m/s | Full Width→l, Small→s (chosen in chat) |
| hasIcon | ✓ | boolean | Works for secondary; tertiary icon skipped |
| loading | ✓ | boolean | Shows ellipsis SVG |
| disabled | ✓ | boolean | Native disabled |

### Link (variant rename)
| Prop | Before | After | Notes |
|---|---|---|---|
| variant | default/inline | **subtle/legal** | Renamed to match Figma (chosen in chat) |
| size | sm/md | sm/md | No change |
| disabled | ✓ | ✓ | No change |
| external | ✓ | ✓ | No change |

## 9. Q&A and User Decisions

| ID | Question | Options | Answer | Status |
|---|---|---|---|---|
| Q-01 | Button size mapping | Full Width→l / Full Width→m | Full Width→l, Small→s (chosen in chat) | resolved |
| Q-02 | Link variant naming | Rename to subtle/legal / Keep default/inline | Rename to subtle/legal (chosen in chat) | resolved |
| Q-03 | Tertiary icon (PNG, not SVG) | Skip / Use arrow-right | Skip icon for now (chosen in chat) | resolved |
| Q-04 | Focus border #D3D3D3 token | --color-border-strong / new token | Use --color-border-strong (AI proposal, chosen in chat) | resolved |
| Q-05 | Tertiary hover bg rgba(34,34,34,0.05) | color-mix from --color-text / new token | color-mix (AI proposal, chosen in chat) | resolved |

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Secondary all states | Correct bg/text/border per state | Storybook + computed style | Visual |
| Tertiary all states | Border + transparent bg + hover overlay | Storybook + computed style | Visual |
| Link subtle/legal | Correct color + underline per size | Storybook + computed style | Visual |
| Click behavior | onClick fires for Button, navigation for Link | Storybook play with fn() | Test assertion |
| Disabled / Tab / Focus | No click, correct focus ring | Real keyboard + callback check | Test assertion |
| Loading | Ellipsis visible, button disabled | Storybook play | DOM check |
| Common rules | No type/token errors | `pnpm ai:check Button`, `pnpm ai:check Link`, `pnpm typecheck`, `pnpm ds:guard` | Pass output |

**Required commands:** `pnpm ai:check Button`, `pnpm ai:check Link`, `pnpm ai:verify Button`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User modifications/decisions: See Q&A above
- Approved revision: —
- Conditions before implementation: Plan approval

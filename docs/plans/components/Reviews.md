---
kind: component
component: Reviews
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=234-2300
facts_complete: true
open_questions: 0
---

# Reviews — Component Plan

## 1. Request and rules

- **Requested work:** Implement the Reviews component from Figma (node 234:2300) with two variants: Review and Review Scale. Build the component + Storybook stories.
- **Read common rules:** `docs/ai-component-workflow.md` v1.0
- **Read spec:** `docs/ai-design-system-spec.md` v1.1
- **Figma file / node / cache:** Yvuke9Yj73aW5x1SL6fWSL / 234:2300 / cached
- **Token baseline:** `src/tokens/tokens.css` (current)

## 2. Component role and AI interpretation

| Item | Confirmed facts (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Two Figma variants: a user review (avatar + name + date + text) and a rating scale list (label + bar + score) | Display-only component; no interactive behavior | Confirmed |
| Clickable area | None in Figma | No click handling; purely presentational | Confirmed |
| Click/select/open behavior | None in Figma | None | Confirmed |
| Keyboard / focus scope | None in Figma | No keyboard interaction; no focusable elements | Confirmed |
| Disabled behavior | None in Figma | Not applicable | Confirmed |

## 3. Existing components and change scope

- **Same-role existing component:** None — this is a new component.
- **Change scope:** New files only; no existing component modifications.
- **Files to change:**
  - `src/components/Reviews/Reviews.tsx` — component
  - `src/components/Reviews/Reviews.css` — styles
  - `src/components/Reviews/Reviews.stories.tsx` — Storybook stories
- **Token plan:** `docs/plans/tokens.md` — add `--color-track` semantic token (if not already present)

## 4. Nested parts

No nested Figma instances found. The avatar is a plain `<img>` or a gray circle `<div>`, not a Figma component instance. The progress bars in Review Scale are inline elements (stacked divs), not instances of the ProgressBar component.

- **Confirmed absence of nested instances:** The avatar ellipse (imgEllipse1) is a raw SVG shape (gray circle), not a component instance. The scale bars are simple stacked divs with background colors.

## 5. Figma states and sizes — full list

| Figma node / combo | Read basis | Event or persistent state | Applied area | Values different from base | Icon presence | Code API/CSS mapping | Confirmed |
|---|---|---|---|---|---|---|---|
| 223:1533 — Review (567×102) | facts file | Persistent display | Avatar + name + date + body text | — | imgEllipse1 (avatar circle) | `variant="review"` | ✅ |
| 225:1585 — Review Scale (309×196) | facts file + variant tsx | Persistent display | List of labeled rating bars with scores | Multi-row layout, no avatar | None | `variant="review-scale"` | ✅ |

- **Focus ring:** Not applicable — no interactive elements.
- **Figma states not present:** No hover/active/disabled states in Figma.
- **No missing reads.**

## 6. Color / alpha / token mapping

| Element / state | Figma value / variable | primitive | semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Review: name text | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | ✅ | |
| Review: date text | #717171 / Neutral 07 | --color-neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✅ | |
| Review: body text | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | ✅ | |
| Review: avatar circle fill | #DDDDDD / Neutral 03 | --color-neutral-03 | --color-border | var(--color-border) | ✅ | Gray placeholder circle |
| Scale: category label | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | ✅ | |
| Scale: score text | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | ✅ | |
| Scale: bar track bg | #D3D3D3 / Neutral 04 | --color-neutral-04 | **--color-track (new)** | var(--color-track) | ✅ needs new token | No existing semantic token matches |
| Scale: bar fill bg | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | ✅ | Reuses text color for fill |

- **New token needed:** `--color-track: var(--color-neutral-04)` — for progress bar track backgrounds.
- **Parent background:** Figma canvas is white (#FFFFFF); component has no explicit background — inherits parent.

## 7. Source icons and assets

| Asset / Figma node | Source path | Size / color | Appears in | Confirmed |
|---|---|---|---|---|
| imgEllipse1 | Downloaded SVG: `<svg width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#DDDDDD"/></svg>` | 40×40, fill #DDDDDD | Review variant only | ✅ |

The avatar SVG is a simple gray circle. When `avatarSrc` prop is provided, render an `<img>` with `border-radius: 50%`. When not provided, render the gray circle as a fallback.

## 8. Public API

| prop / event | Basis | Default / allowed | Actual behavior | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `variant` | Figma: type | `"review"` \| `"review-scale"` | Switches between Review and Review Scale layout | N/A | ✅ |
| `name` | Figma text: "Hanna" | `string` | Displayed as reviewer name (Review only) | N/A | ✅ |
| `date` | Figma text: "January 2023" | `string` | Displayed as review date (Review only) | N/A | ✅ |
| `body` | Figma text: review content | `string` | Review body text (Review only) | N/A | ✅ |
| `avatarSrc` | User choice | `string \| undefined` | Avatar image URL; falls back to gray circle | N/A | ✅ |
| `ratings` | User choice | `{ label: string; value: number; max?: number }[]` | Array of rating items for Review Scale | N/A | ✅ |
| `className` | Standard | `string \| undefined` | Additional CSS class | N/A | ✅ |

## 9. Q&A

| ID | Item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Component name | Reviews / Review | Reviews (chosen in chat) | ✅ resolved |
| Q-02 | Track color #D3D3D3 mapping | New semantic token / reuse --color-border / use primitive | New semantic token --color-track (chosen in chat) | ✅ resolved |
| Q-03 | Avatar image support | Accept avatarSrc prop / static gray circle | Accept avatarSrc prop (chosen in chat) | ✅ resolved |
| Q-04 | Scale data configurability | Array prop / fixed categories | Array prop (chosen in chat) | ✅ resolved |

## 10. Verification plan

| Check | Expected result | Method | Evidence |
|---|---|---|---|
| Review variant renders correctly | Avatar circle + name + date + body at correct sizes/colors | `pnpm ai:check Reviews` + Storybook visual | Check passes |
| Review Scale variant renders correctly | List of labeled bars with scores | `pnpm ai:check Reviews` + Storybook visual | Check passes |
| All variants render | Both variants in Matrix story | `pnpm ai:verify Reviews` | No errors |
| Avatar fallback | Gray circle when no avatarSrc; `<img>` when provided | Storybook visual | Verified |
| Token usage | Only semantic tokens in CSS | `pnpm ds:guard` | G1-G16 pass |
| Type safety | No type errors | `pnpm typecheck` | Pass |

Required commands: `pnpm ai:check Reviews`, `pnpm ai:verify Reviews`, `pnpm typecheck`, `pnpm ds:guard`.

## 11. User review

- User decisions: Name=Reviews, track=new semantic token, avatar=avatarSrc prop, scale=array prop
- Approved revision: —
- Conditions before implementation: —

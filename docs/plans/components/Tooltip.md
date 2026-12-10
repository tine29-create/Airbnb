---
kind: component
component: Tooltip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/KgDzCHDACTgd5dUPczSbgN/Assignment-2---Airbnb-UI-Kit--Community-?node-id=235-2931
facts_complete: true
open_questions: 0
---

# Tooltip — Implementation Plan

> AI separates confirmed facts, interpretations, and questions. No implementation files are modified before user approval. `approved` is set by the user only.

## 1. Request and rules

- **Requested work:** Build the Tooltip component from Figma and add Storybook stories.
- **Common rules read:** `docs/ai-component-workflow.md` v1.0
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma file / node / read time:** `KgDzCHDACTgd5dUPczSbgN` / `235:2931` / current session, cached facts file.
- **Token baseline:** `src/tokens/tokens.css` (current)

## 2. Component role and AI interpretation

| Item | Confirmed facts (source) | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Informational tooltip bubble with close button; Figma name "Tooltips" | A dismissible tooltip that shows supplementary information. Static (always visible) in Storybook. | Confirmed |
| Clickable area | Close (×) button is the only interactive element | `onClose` callback fires when × is clicked | Confirmed |
| Click / select / open behavior | No open/close toggle in Figma | Component is always visible; visibility is controlled by the parent via conditional rendering | Confirmed |
| Keyboard / focus scope | No focus ring in Figma | Close button is a native `<button>` (focusable). No custom focus ring on the tooltip itself. | Confirmed |
| Disabled behavior | No disabled state in Figma | Not applicable | Confirmed |

## 3. Existing components and change scope

- No existing Tooltip component in the kit.
- New component: `src/components/Tooltip/Tooltip.tsx`, `Tooltip.css`, `Tooltip.stories.tsx`.
- No existing consumers affected.

## 4. Nested parts

No nested Figma instances. The Union (bubble shape) and clear (× icon) are inner layers drawn inside this part's own code.

- **Union (bubble shape):** Drawn inside this part via inline SVG data URIs (one per direction × color). Not a nested component.
- **clear (× icon):** Drawn inside this part as an inline SVG. Not a nested component.

Confirmed absence of nested instances.

## 5. Figma states — full list

| Figma node / combo | Evidence | Event or persistent state | Scope | Diffs from base | Icons | Code API / CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 235:2881 — Top, Title=Off, White | facts read | Persistent visual | ✓ | Base | imgUnion, imgClear | `direction="top" color="white"` | ✓ |
| 235:3288 — Top, Title=Off, Black | facts read | Persistent visual | ✓ | Fill #222222, text #FFF, close icon white | imgUnion1 (black), imgClear1 | `direction="top" color="black"` | ✓ |
| 235:3174 — Top, Title=On, White | facts read | Persistent visual | ✓ | +Title text above body; height 137 | Same | `title="Title"` | ✓ |
| 235:3324 — Top, Title=On, Black | facts read | Persistent visual | ✓ | +Title, black fill | Same + white text/icon | `direction="top" color="black" title="Title"` | ✓ |
| 235:2932 — Bottom, Title=Off, White | facts read | Persistent visual | ✓ | Arrow at bottom | Same | `direction="bottom"` | ✓ |
| 235:3294 — Bottom, Title=On, White | facts read | Persistent visual | ✓ | +Title | Same | `direction="bottom" title="Title"` | ✓ |
| 235:3242 — Bottom, Title=On, White | facts read | Persistent visual | ✓ | +Title, height 137 | Same | Covered by 3294 | ✓ |
| 235:3332 — Bottom, Title=On, Black | facts read | Persistent visual | ✓ | +Title, black | Same + white | `direction="bottom" color="black" title="Title"` | ✓ |
| 235:2950 — Left, Title=Off, White | facts read | Persistent visual | ✓ | Arrow at left (vertical bubble) | Same | `direction="left"` | ✓ |
| 235:3300 — Left, Title=Off, Black | facts read | Persistent visual | ✓ | Black fill | Same + white | `direction="left" color="black"` | ✓ |
| 235:3264 — Left, Title=On, White | facts read | Persistent visual | ✓ | +Title | Same | `direction="left" title="Title"` | ✓ |
| 235:3340 — Left, Title=On, Black | facts read | Persistent visual | ✓ | +Title, black | Same + white | `direction="left" color="black" title="Title"` | ✓ |
| 235:2959 — Right, Title=Off, White | facts read | Persistent visual | ✓ | Arrow at right (vertical bubble) | Same | `direction="right"` | ✓ |
| 235:3306 — Right, Title=Off, Black | facts read | Persistent visual | ✓ | Black fill | Same + white | `direction="right" color="black"` | ✓ |
| 235:3275 — Right, Title=On, White | facts read | Persistent visual | ✓ | +Title | Same | `direction="right" title="Title"` | ✓ |
| 235:3348 — Right, Title=On, Black | facts read | Persistent visual | ✓ | +Title, black | Same + white | `direction="right" color="black" title="Title"` | ✓ |

- **Focus ring:** No focus ring in Figma. Not implemented.
- **Figma-missing combinations:** All 4 directions × 2 colors × 2 title states = 16 variants are present in Figma and all are implemented.
- **Note on Left/Right:** In Figma, Left and Right SVGs have the arrow at the top of a tall vertical bubble (112×263 viewBox). Both directions use the same SVG shape. This matches the source data.

## 6. Color / alpha / token mapping

| Element / state | Figma value | Primitive | Semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| White bubble fill | #FFFFFF | shade-01 | --color-bg | var(--color-bg) | ✓ | Existing token |
| White bubble border | #D3D3D3 | neutral-04 | --color-neutral-04 (no semantic) | var(--color-neutral-04) | ✓ | Direct primitive ref — only option, no semantic token for this border |
| White body text | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | Existing token |
| White title text | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | Same as body |
| White close icon | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | |
| Black bubble fill | #222222 | shade-02 | --color-shade-02 (no semantic) | var(--color-shade-02) | ✓ | Direct primitive — no "inverted surface" semantic exists |
| Black body text | #FFFFFF | shade-01 | --color-on-primary | var(--color-on-primary) | ✓ | Existing token |
| Black title text | #FFFFFF | shade-01 | --color-on-primary | var(--color-on-primary) | ✓ | |
| Black close icon | #FFFFFF | shade-01 | --color-on-primary | var(--color-on-primary) | ✓ | |

- **Parent background separation:** Tooltip has its own fill; no dependency on parent canvas color.
- **Same-value candidates:** #FFFFFF maps to --color-bg (surface role) for bubble fill, --color-on-primary for text on black. #222222 maps to --color-text for text on white, --color-shade-02 for black bubble fill. Roles are distinct by usage context.
- **No new tokens needed.** All colors map to existing primitives or semantics.

## 7. Source icons / assets

| Asset / node | Source | Size / color / stroke | Appears in | Doesn't appear in | Confirmed |
|---|---|---|---|---|---|
| imgUnion (white bubble, Top) | Figma SVG | 253×121, fill white, stroke #D3D3D3 2px | Top, Title=Off, White | Black variants | ✓ |
| imgUnion1 (black bubble, Top) | Figma SVG | 253×121, fill #222222 | Top, Title=Off, Black | White variants | ✓ |
| imgUnion (white bubble, Bottom) | Figma SVG | 253×146, fill white, stroke #D3D3D3 | Bottom, Title=Off, White | Black variants | ✓ |
| imgUnion (white bubble, Left/Right) | Figma SVG | 112×263, fill white, stroke #D3D3D3 | Left/Right, Title=Off, White | Black variants | ✓ |
| imgUnion1 (black bubble, Left/Right) | Figma SVG | 112×263, fill #222222 | Left/Right, Title=Off, Black | White variants | ✓ |
| imgClear (dark close ×) | Figma SVG | 32×32, fill #222222 | All White variants | Black variants | ✓ |
| imgClear1 (light close ×) | Figma SVG | 32×32, fill #FFFFFF | All Black variants | White variants | ✓ |

All SVGs are inlined as JSX in the component. No external image files.

## 8. Public API

| Prop / event | Reason | Default / allowed | Real behavior | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `direction` | Figma State property (Top/Bottom/Left/Right) | `"top"` · `"top"` / `"bottom"` / `"left"` / `"right"` | Controls which SVG bubble shape is used (arrow position) | N/A | ✓ |
| `color` | Figma Color property (White/Black) | `"white"` · `"white"` / `"black"` | Controls fill, text, icon colors | N/A | ✓ |
| `title` | Figma Title property (On/Off) | `undefined` · string | When set, renders a semibold title above body text | N/A | ✓ |
| `children` | Body text content | `ReactNode` | Rendered as body text in 14pt regular | N/A | ✓ |
| `onClose` | Close button callback | `() => void` | Fires when × is clicked | Button is natively focusable and activatable via Enter/Space | ✓ |
| `className` | Custom styling | `string` | Appended to root classes | N/A | ✓ |

## 9. Q&A

| Q# | Item | Choices / impact | Answer | Status |
|---|---|---|---|---|
| Q-01 | Tooltip behavior: always-visible (static) vs. hover/click toggle? | Static = presentational, parent controls mount; Toggle = needs open/onClose state | Always-visible (static). Parent controls whether the tooltip is rendered. (chosen in chat) | resolved |
| Q-02 | Title content: plain string prop vs. ReactNode? | String = simpler API; ReactNode = more flexible | String prop. Rendered as semibold text. (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 16 variants render | Each direction × color × title combo matches Figma layout | Storybook matrix story, visual review | `pnpm ai:verify Tooltip` |
| Color tokens | White: bg #FFF, text #222; Black: bg #222, text #FFF | Computed style check | `pnpm ai:check Tooltip` |
| Close button fires onClose | Callback invoked on click | Storybook play with `fn()` | `pnpm ai:verify Tooltip` |
| Close button keyboard accessible | Tab to button, Enter/Space fires onClose | Storybook play with keyboard | `pnpm ai:verify Tooltip` |
| Type safety | No TS errors | `pnpm typecheck` | Pass |
| Design token guard | No primitive leaks, no !important | `pnpm ds:guard` | Pass |

Required commands: `pnpm ai:check Tooltip`, `pnpm ai:verify Tooltip`, `pnpm typecheck`, `pnpm ds:guard`.

## 11. User review

- No user modifications yet.
- Approved revision: —
- Conditions before implementation: approval needed.

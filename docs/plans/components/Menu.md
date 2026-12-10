---
kind: component
component: Menu
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=237-2184
facts_complete: true
open_questions: 0
---

# Menu — Component Implementation Plan

> AI separates confirmed facts, interpretations, and open questions. No implementation files are modified before user approval.

## 1. Request and Rules

- **Request**: Implement the "Drop down / Open" Figma design as a new `Menu` component and add Storybook stories.
- **Rules read**: `docs/ai-component-workflow.md` v1.0, R01~R09
- **Spec read**: `docs/ai-design-system-spec.md` v1.1
- **Figma file/node/query time**: `Yvuke9Yj73aW5x1SL6fWSL` / node `237:2184` / cached (within 10 min)
- **Token baseline**: `src/tokens/tokens.css` (current)

## 2. Component Role and AI Interpretation

| Item | Confirmed facts (source) | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma: "Drop down / Open" — a vertical list of text items with a divider, white bg, rounded corners, shadow | A navigation/action menu that displays a list of clickable items. Distinct from the existing `Dropdown` (form select). | Pending |
| Clickable area | Each text item spans full width, left-padded 24px | Each menu item is a clickable row; the entire row is the hit target | Pending |
| Click/select behavior | Not specified in Figma (static design) | Items trigger callbacks; menu closes on click. Actual behavior depends on consumer. | Pending |
| Keyboard/focus scope | Not specified in Figma | Arrow keys navigate items, Enter/Space selects, Escape closes, Tab closes | Pending |
| Disabled behavior | Not shown in Figma | Individual items can be disabled; entire menu can be hidden/closed | Pending |

## 3. Existing Components and Change Scope

- **Existing `Dropdown`**: A form select (combobox + listbox pattern) for picking one option. Different purpose.
- **No existing `Menu`**: This is a new component.
- **Reason for new component**: The Figma design is a navigation menu (Airbnb-style user menu), not a form select.
- **Files to create**:
  - `src/components/Menu/Menu.tsx`
  - `src/components/Menu/Menu.css`
  - `src/components/Menu/Menu.stories.tsx`
  - `src/components/Menu/index.ts`
- **Impact on existing components**: None. This is additive.

## 4. Nested Parts

The Figma design contains only text elements and a divider line (SVG). No Figma component instances.

- **Confirmed absence of nested instances**: The design contains plain text (`<p>` elements) and a separator line (inline SVG). No nested component instances.

## 5. Figma States/Sizes — Full List

| Figma node ID / combo | Read evidence | Event or persistent state | Applied to | Values differing from base | Icons | Code API/CSS mapping | Confirmed |
|---|---|---|---|---|---|---|---|
| 237:2184 / Drop down / Open / 243×254 | facts file | Persistent open state | Container + items | — | Divider line (imgLine10) | `ds-menu` root, `ds-menu__item` children | ✓ |

- **Focus ring scope**: Not shown in Figma. AI proposes: focus-visible outline on each item, matching trigger pattern.
- **States not in Figma**: hover, focus, closed, disabled items. These are CSS states (`:hover`, `:focus-visible`) or props (`disabled`).
- **No failed/truncated reads**.

## 6. Color/Alpha/Token Mapping

| Element / state | Figma value / variable | primitive | semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Container bg | #FFFFFF / Shade 01 | --color-shade-01 | --color-surface | var(--color-surface) | ✓ | |
| Text (all items) | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | ✓ | |
| Divider line | #DDDDDD / Neutral 03 | --color-neutral-03 | --color-border | var(--color-border) | ✓ | |
| Shadow | 0px 4px 18px rgba(0,0,0,0.17) / "Elevation 01" | — | — | **No matching token** | ✗ | See Q-01 |

- **Parent background**: Figma shows container on white/transparent. Component bg is `--color-surface` (#FFFFFF).
- **Same-value candidates**: `--color-bg` and `--color-surface` both resolve to #FFFFFF. Using `--color-surface` (raised surface for overlays).

## 7. Source Icons/Assets

| Asset / Figma node | Source vector/hash | Size/color/stroke | Appears in | Confirmed |
|---|---|---|---|---|
| imgLine10 (divider) | Inline SVG: `<line x2="243" stroke="#DDDDDD"/>` | 243×1, stroke #DDDDDD | Base variant only | ✓ |

The divider is a simple horizontal line. Implementation: `<hr>` styled with `--color-border`, no SVG needed.

## 8. Public API and Behavior

| Prop / event | Rationale | Default / allowed | Actual behavior | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| `items` | Menu items to display | `MenuItem[]` required | Renders list of items | — | Pending |
| `onItemClick` | Callback when item clicked | `(value: string) => void` | Fires with item value, closes menu | Enter/Space triggers | Pending |
| `open` | Controlled open state | `boolean` | Shows/hides menu | Escape closes | Pending |
| `onOpenChange` | Open state change callback | `(open: boolean) => void` | Parent controls visibility | — | Pending |
| `align` | Horizontal alignment | `"start" \| "end"` default `"start"` | Positions menu relative to trigger | — | Pending |

**MenuItem type**:
```ts
interface MenuItem {
  value: string;
  label: string;
  disabled?: boolean;
  /** If true, renders a divider before this item */
  divider?: boolean;
}
```

## 9. Q&A and User Decisions

| ID | Open item and rationale | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Figma shadow "Elevation 01" (0px 4px 18px rgba(0,0,0,0.17)) has no matching token. Only `--shadow-elevation-03` exists (different values). | **A**: Add new token `--shadow-elevation-01` matching Figma exactly. **B**: Use closest existing `--shadow-elevation-03` (visual difference). | Q: Add new shadow token or use existing? → A: Add new token `--shadow-elevation-01` matching Figma exactly (chosen in chat) | resolved |
| Q-02 | Menu items: should they be `<button>` or `<a href>`? Figma shows navigation labels (Sign up, Log in, Host, Help) suggesting links. | **A**: `<button>` with callback — consumer handles navigation. **B**: `<a>` with `href` prop per item — native link behavior. | Q: Button or anchor for menu items? → A: `<button>` with callback; consumer handles navigation in onItemClick (chosen in chat) | resolved |

## 10. Verification Plan

| Check | Expected result | Method | Evidence |
|---|---|---|---|
| Base state and canvas bg | White container, 16px radius, shadow, items visible | Computed style in Storybook iframe | Pending |
| All states/sizes | Hover highlight, focus ring, disabled item dimmed | Real pointer/keyboard in Storybook | Pending |
| Divider rendering | 1px line, full width, #DDDDDD color | DOM inspection | Pending |
| Click behavior | Callback fires, menu closes | Storybook play function with fn() | Pending |
| Keyboard: Tab/Arrow/Enter/Escape | Focus moves, items selectable, Escape closes | Real keyboard in Storybook play | Pending |
| Common rules | No token violations, types correct | `pnpm ai:check Menu`, `pnpm typecheck`, `pnpm ds:guard` | Pending |

## 11. User Review

- User modifications/decisions: Component named "Menu" (chosen in chat)
- Approved revision: —
- Conditions before implementation: Q-01, Q-02 resolved

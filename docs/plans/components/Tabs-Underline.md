---
kind: component
component: Tabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/KgDzCHDACTgd5dUPczSbgN/Assignment-2---Airbnb-UI-Kit--Community-?node-id=229-2214
facts_complete: true
open_questions: 0
---

# Tabs — underline variant

> Adding `variant="underline"` to the existing Tabs component. Each tab shows an optional icon above the label with a 2px underline indicator when selected.

## 1. Request and rules

- Request: Implement the "Underline Tabs" Figma component and update Storybook
- Rules read: `docs/ai-component-workflow.md` v1.0 §§1–5
- Spec read: `docs/ai-design-system-spec.md` v1.1
- Figma file/node/time: `KgDzCHDACTgd5dUPczSbgN` / `229:2214` / cache from hook pre-read
- Target code/tokens: `src/components/Tabs/` + `src/tokens/tokens.css` (current)

## 2. Component role and AI interpretation

| Item | Confirmed fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Part role | Figma: tab item with icon + label + underline; 4 states (Default/Hover/Pressed/Focus) × Line On/Off × Icon On/Off | A navigation tab that uses icon+label layout and an underline as the selected indicator. Extends existing Tabs with `variant="underline"`. | Confirmed: add as variant (chosen in chat) |
| Clickable area | Figma: whole item (icon + label + underline) is one clickable unit | Each `<button>` wraps icon + label; underline is a `::after` pseudo-element | AI interpretation |
| Click/select behavior | Same tab-switching pattern as existing Tabs | Reuse existing `select(id)` + `onTabChange` callback; no new behavior | AI interpretation |
| Keyboard / focus | Focus state: 2px border, 8px radius, padding 16px/10px around content | `:focus-visible` ring on the button; matches Figma focus frame dimensions (60×75 icon-on, 72×51 icon-off) | AI interpretation |
| Disabled | Not shown in Figma | Reuse existing `disabled` prop + `--color-text-disabled` | AI interpretation |

## 3. Existing component and change scope

- Existing: `src/components/Tabs/Tabs.tsx` — `Tabs` with `variant: "line" | "contained"`, `size`, `orientation`, `items`, `onTabChange`, etc.
- Existing stories: `Tabs.stories.tsx` — Line, Contained, Matrix
- Reason to modify: the underline variant shares tab behavior (ARIA tabs pattern, roving tabindex, keyboard nav) but differs visually
- Files to change:
  - `src/components/Tabs/Tabs.tsx` — add `"underline"` to `TabsVariant`, render icon + underline layout
  - `src/components/Tabs/Tabs.css` — add `.ds-tabs--underline` styles
  - `src/components/Tabs/Tabs.stories.tsx` — add Underline story, update Matrix
- Impact on existing consumers: none — additive change, no existing props/behavior modified

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Dome (235:1804) | unknown | none confirmed | Icon=On variants | none — drawn inside this part from the Figma SVG | confirmed |

- The "Dome" instance is a 24×24 house icon. The original component/set name is not exposed by Figma metadata. The facts file also identifies an inner layer "Dome (235:1853)" as drawn inside this part's own code (not a nested kit component). The icon SVG is rendered directly in the component from the Figma source.
- The student's `my-assets/icons/Type=Homes.svg` is a raster PNG inside an SVG wrapper — cannot copy vector geometry. The Figma SVG is used directly (chosen in chat).

## 5. Figma states — full list

| Figma node / combination | Evidence | Event or persistent state | Target | Different from base | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 150:2355 Default, Line=On, Icon=On | read | persistent (selected) | tab selected + icon visible | base state | yes | `aria-selected="true"`, icon rendered | ✓ |
| 229:2085 Default, Line=On, Icon=Off | read | persistent (selected, no icon) | tab selected, no icon | text 37×33 | no | `aria-selected="true"`, no icon | ✓ |
| 225:1692 Default, Line=Off, Icon=On | read | persistent (unselected + icon) | tab not selected | text #717171, no underline | yes | default color, icon rendered | ✓ |
| 229:2086 Default, Line=Off, Icon=Off | read | persistent (unselected) | tab not selected, no icon | text #717171, 37×17 | no | default color | ✓ |
| 225:1728 Hover, Line=On, Icon=On | read | `:hover` on selected tab | hover selected + icon | text #B0B0B0 | yes | `:hover` + `aria-selected` | ✓ |
| 229:2087 Hover, Line=On, Icon=Off | read | `:hover` on selected | hover selected | text #B0B0B0 | no | `:hover` + `aria-selected` | ✓ |
| 225:1727 Hover, Line=Off, Icon=On | read | `:hover` on unselected | hover unselected + icon | text #B0B0B0 | yes | `:hover` | ✓ |
| 229:2084 Hover, Line=Off, Icon=Off | read | `:hover` on unselected | hover unselected | text #B0B0B0 | no | `:hover` | ✓ |
| 229:1866 Pressed, Line=On, Icon=On | read | `:active` on selected | pressed selected + icon | text #B0B0B0 | yes | `:active` + `aria-selected` | ✓ |
| 229:2082 Pressed, Line=On, Icon=Off | read | `:active` on selected | pressed selected | text #B0B0B0 | no | `:active` + `aria-selected` | ✓ |
| 229:1867 Pressed, Line=Off, Icon=On | read | `:active` on unselected | pressed unselected + icon | text #B0B0B0 | yes | `:active` | ✓ |
| 229:2081 Pressed, Line=Off, Icon=Off | read | `:active` on unselected | pressed unselected | text #B0B0B0 | no | `:active` | ✓ |
| 225:1762 Focus, Line=On, Icon=On | read | `:focus-visible` on selected | focus ring + selected + icon | 60×75, border 2px #222, radius 8px | yes | `:focus-visible` + `aria-selected` | ✓ |
| 229:2083 Focus, Line=On, Icon=Off | read | `:focus-visible` on selected | focus ring + selected | 72×51, border 2px #222, inner #D3D3D3 | no | `:focus-visible` + `aria-selected` | ✓ |
| 227:1790 Focus, Line=Off, Icon=On | read | `:focus-visible` on unselected | focus ring + unselected + icon | 60×69, border 2px #222 | yes | `:focus-visible` | ✓ |
| 229:2080 Focus, Line=Off, Icon=Off | read | `:focus-visible` on unselected | focus ring + unselected | 69×49, border 2px #222, inner #D3D3D3 | no | `:focus-visible` | ✓ |

- Focus ring: 2px solid border, 8px border-radius, wraps the entire tab button. Outer border #222222 (--color-text), inner border #D3D3D3 (--color-track). Content padding: 16px top, 10px sides (from Figma focus frame dimensions).
- States not in Figma: Disabled (reuse existing `--color-text-disabled`).
- All variants read successfully.

## 6. Colors, alpha, design tokens

| Element / state | Figma value / alpha | primitive | semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| text/icon — selected (base) | #222222 | --color-shade-02 | --color-text | var(--color-text) | ✓ | |
| text/icon — unselected default | #717171 | --color-neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✓ | |
| text/icon — hover (all) | #B0B0B0 | --color-neutral-06 | --color-image-placeholder | var(--color-image-placeholder) | ✓ | |
| text/icon — pressed (all) | #B0B0B0 | --color-neutral-06 | --color-image-placeholder | var(--color-image-placeholder) | ✓ | |
| text/icon — disabled | not in Figma | — | --color-text-disabled | var(--color-text-disabled) | ✓ | reused from existing Tabs |
| underline — selected | #222222 | --color-shade-02 | --color-text | var(--color-text) | ✓ | matches text color |
| underline — unselected | not shown (Line=Off) | — | — | — | — | no underline when unselected |
| focus ring — outer border | #222222 | --color-shade-02 | --color-text | var(--color-text) | ✓ | |
| focus ring — inner border | #D3D3D3 | --color-neutral-04 | --color-track | var(--color-track) | ✓ | |

- **Note on underline hover/pressed color**: The Figma color data lists #B0B0B0 for the underline in Hover/Pressed + Line=On states, but the corresponding SVG assets (imgLine5) use #D3D3D3. I interpret the underline color as matching the text color in each state (selected=#222222, hover/pressed=#B0B0B0). This is consistent with the existing `line` variant behavior where the indicator matches the text.
- Component fill: transparent (no background). Parent background is not specified in Figma — the component is transparent.
- All colors use existing semantic tokens. No new tokens needed.

## 7. Source icons and assets

| Asset / Figma node | Source path / hash | Size / color / stroke | Appears in | Does not appear in | Confirmed |
|---|---|---|---|---|---|
| imgGroup (house icon) | Figma SVG from facts file | 24×24, fill #222222 | All Icon=On variants | Icon=Off variants | ✓ |

- The house icon SVG is rendered as JSX in the component. Fill uses `currentColor` so it follows the text color of each state.
- The underline is not an icon — it's a `::after` pseudo-element (2px height, full width of the tab content area).

## 8. Public API and behavior

| Prop / event | Reason | Default / allowed | Real behavior | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `variant` | Extended to include `"underline"` | `"line"` / `"contained"` / `"underline"` | Changes visual style of tab list and tabs | — | ✓ (chosen in chat) |
| `items` | Existing — each item can have an `icon` field | `TabItem[]` | When variant=underline, items render icon above label | — | existing prop |
| `onTabChange` | Existing | `(id: string) => void` | Called when a tab is clicked | — | existing prop |
| `defaultTab` | Existing | `string` | Sets initially selected tab | — | existing prop |
| `disabled` (on TabItem) | Existing | `boolean` | Tab is not clickable, uses disabled color | Native disabled attribute | existing prop |
| Keyboard nav | Existing (roving tabindex) | Arrow keys, Home, End | Same for underline variant | ✓ | existing behavior |

- **New field on TabItem**: `icon?: ReactNode` — optional icon rendered above the label when `variant="underline"`. The existing `TabItem` interface needs this field added.

## 9. Q&A and user decisions

| ID | Item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Add "underline" as variant of existing Tabs, or new component? | Variant: reuses ARIA/keyboard logic. New: isolated but duplicates. | Add 'underline' variant (chosen in chat) | resolved |
| Q-02 | How to handle the house icon? | Figma SVG directly: use source geometry. Export: student provides vector. | Use the Figma SVG directly (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state + canvas background | Transparent bg, text #222 (selected) / #717171 (unselected) | computed style in Storybook iframe | `ai:verify` |
| All states × icon on/off | Correct text color, underline presence, focus ring | Real `:hover`/`:active`/`:focus-visible` via Playwright | `ai:verify` |
| Icon rendering | House icon 24×24, currentColor fill | DOM + computed style check | `ai:verify` |
| Click / select behavior | Tab switches, underline moves, callback fires | Storybook `play` with `fn()`, `userEvent.click` | `play` function |
| Keyboard nav (Tab, Arrow, Home, End) | Roving tabindex, correct tab focused | Storybook `play` with `userEvent.tab()` + keyboard | `play` function |
| Disabled | No click, disabled color, not focusable | `play` with click assertion | `play` function |
| Nested parts identity | Icon renders inside `ds-tabs` root (not a separate kit component) | DOM check | `ai:verify` |
| Common rules + existing consumers | No regression in line/contained variants | `pnpm typecheck`, `pnpm ds:guard`, `pnpm ai:check Tabs` | command output |

Required commands: `pnpm ai:check Tabs`, `pnpm ai:verify Tabs`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- User decisions: Add underline variant to existing Tabs; use Figma SVG for icon
- Approved revision: —
- Conditions before implementation: plan approval

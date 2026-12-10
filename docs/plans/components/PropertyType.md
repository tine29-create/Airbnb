---
kind: component
component: PropertyType
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/KgDzCHDACTgd5dUPczSbgN/Assignment-2---Airbnb-UI-Kit--Community-?node-id=234-2853
facts_complete: true
open_questions: 0
---

# PropertyType Component Plan

## 1. Request and Rules

- Requested work: Implement a PropertyType component from Figma — a selectable card showing a property type (icon + label)
- Common rules read: `docs/ai-component-workflow.md` v1.0
- Spec read: `docs/ai-design-system-spec.md` v1.1
- Figma file/node/query time/cache: KgDzCHDACTgd5dUPczSbgN / 234-2853 / 2026-12-10 / fresh
- Token baseline: `src/tokens/tokens.css` (current)

## 2. Component Role and AI Interpretation

| Item | Confirmed facts (source) | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma: card with icon + label, 5 states | Selectable toggle button for property type filtering | Confirmed: toggle |
| Clickable area | Root frame 166×123 | Entire card is clickable | Confirmed |
| Click/select behavior | Figma has "Selected" state | Toggle: click to select/deselect, uses aria-pressed | Confirmed: toggle (single select) |
| Keyboard/focus scope | Figma has "Focus" state with outer ring | Tab-focusable button, focus-visible shows outer ring | AI interpretation |
| Disabled behavior | Not shown in Figma | Support disabled prop (standard pattern) | AI interpretation |

## 3. Existing Components and Change Scope

- Same-role existing components: `Chip` (toggle chip), `ContentSwitcher` (segmented control)
- Existing props/stories support: Chip uses `pressed`, `defaultPressed`, `onPressedChange`, `disabled`
- Reason for new component: PropertyType has distinct visual design (card with icon, larger size, different states) — not a variant of Chip
- Files to change: New files only
  - `src/components/PropertyType/PropertyType.tsx`
  - `src/components/PropertyType/PropertyType.css`
  - `src/components/PropertyType/PropertyType.stories.tsx`
  - `src/components/PropertyType/index.ts`
- Existing consumers affected: None (new component)

## 4. Nested Parts

No nested Figma instances. The icon (imgGroup) is an inline SVG drawn inside this part.

- Confirmed absence of nested instances: The imgGroup is a raw SVG asset, not a Figma component instance.

## 5. Figma States/Sizes Complete List

| Figma node / combo | Read basis | Event or persistent state | Applied to | Different from base | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 234:2852 Default | read | base state | root | — | house SVG | default styles | ✓ |
| 234:2850 Hover | read | :hover | root | border: #222222 | house SVG | :hover border-color | ✓ |
| 234:2848 Pressed | read | :active | root | border: #222222, size 161×119 (scale effect) | house SVG | :active styles | ✓ |
| 234:2851 Focus | read | :focus-visible | root + outer ring | border: #222222, outer frame 172×129 at 3,3 | house SVG | :focus-visible + outline | ✓ |
| 234:2849 Selected | read | [aria-pressed="true"] | root | background: #F7F7F7, border: #222222 | house SVG | [aria-pressed="true"] styles | ✓ |

- Focus ring scope: Outer frame at position (3,3), size 166×123, surrounds the card. Implemented as `outline` with 3px offset.
- States not in Figma: Disabled (AI addition following standard pattern)
- Focus inner frame (234:2851 "State=Default" inside Focus): This is the card itself within the focus state — the outer frame is the focus indicator.

## 6. Color/Alpha/Token Mapping

| Element / state | Figma value / variable | primitive | semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| root border (default) | #DDDDDD / --color-neutral-03 | neutral-03 | --color-border | var(--color-border) | ✓ | |
| root background (default) | #FFFFFF (implicit) | shade-01 | --color-bg | var(--color-bg) | ✓ | |
| text/icon color | #222222 / --color-shade-02 | shade-02 | --color-text | var(--color-text) | ✓ | |
| root border (hover/press/focus) | #222222 / --color-shade-02 | shade-02 | --color-text | var(--color-text) | ✓ | Border darkens to text color |
| root background (selected) | #F7F7F7 / --color-neutral-01 | neutral-01 | --color-surface-raised | var(--color-surface-raised) | ✓ | |
| root border (selected) | #222222 / --color-shade-02 | shade-02 | --color-text | var(--color-text) | ✓ | |
| focus ring | #DDDDDD (inner frame border) | neutral-03 | --color-border | var(--color-border) | ✓ | Outer outline uses text color |

- Component fill vs Figma parent background: Card has white background (#FFFFFF = --color-bg), parent canvas assumed white
- Same value candidates: #222222 maps to --color-text (role: text/border emphasis)
- No new tokens needed — all values exist in semantic layer

## 7. Source Icons/Assets

| Asset / node | Source | Size/color/stroke | Appears in | Does not appear in | Confirmed |
|---|---|---|---|---|---|
| imgGroup (house) | Figma SVG (facts file) | 31.5×30, fill #222222 | All states | — | ✓ |

- SVG is inlined as JSX with exact geometry preserved
- Color is #222222 (--color-text) — uses currentColor for theme compatibility

## 8. Public API

| Prop / event | Basis | Default / allowed | Real behavior | Keyboard/disabled | User confirmed |
|---|---|---|---|---|---|
| icon | Figma shows house icon | ReactNode | Renders icon area | — | AI interpretation |
| children | Figma shows "House" label | ReactNode | Label text | — | AI interpretation |
| pressed | Figma Selected state | boolean, undefined | Controlled selected state | — | ✓ toggle |
| defaultPressed | Standard pattern | boolean, false | Initial uncontrolled state | — | ✓ |
| onPressedChange | Toggle behavior | (pressed: boolean) => void | Called on click | — | ✓ |
| disabled | Standard pattern | boolean, false | Disables button, reduces opacity | aria-disabled, no click | ✓ |
| className | Standard pattern | string | Additional classes | — | ✓ |

## 9. Q&A

| Q ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Component name | PropertyType / CategoryCard / FilterCard | PropertyType | resolved |
| Q-02 | Behavior | Toggle / Group / Button | Toggle (single select) | resolved |

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state on canvas bg | White bg, #DDD border, icon + label | computed style / Storybook | Screenshot |
| All states | Match Figma colors/spacing | :hover/:active/:focus-visible/[aria-pressed] | Playwright hover/tab |
| Icon presence | House SVG in all states | DOM check | ai:verify |
| Click toggle | aria-pressed toggles, callback fires | play fn() + userEvent | Storybook play |
| Disabled | No click, reduced opacity | play check | Storybook play |
| Tab/Focus | Tab to focus, focus-visible ring | userEvent.tab() | Storybook play |
| Common rules | Type/token/guard pass | pnpm commands | CI output |

Required commands: `pnpm ai:check PropertyType`, `pnpm ai:verify PropertyType`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User decisions: Name=PropertyType, Behavior=Toggle
- Approved revision: —
- Conditions before implementation: Plan approval

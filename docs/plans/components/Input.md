---
kind: component
component: Input
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=208-2159
facts_complete: true
open_questions: 0
---

# Input component plan

> Text input field with optional label, helper text, trailing icon, and error state.

## 1. Request and rules

- Requested work: Implement a text Input component from Figma node 208:2159 with all 40 variants (4 states × 2 statuses × combinations of label/helper text/icon)
- Read common rules: `docs/ai-component-workflow.md` v1.0
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file: Yvuke9Yj73aW5x1SL6fWSL, node 208:2159, read 2026-12-09, cached
- Token basis: `src/tokens/tokens.css` (current)

## 2. Component role and AI interpretation

| Item | Confirmed facts (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Text input field with label, placeholder, helper text, trailing icon, error state | Standard form text input | Confirmed: name "Input" |
| Clickable area | Input box receives focus on click | Native `<input>` element focus behavior | Confirmed |
| Click/select/open action | Click focuses the input; no dropdown or popup | Standard text input behavior | Confirmed |
| Keyboard/focus scope | Tab navigates to input; focus shows 2px border | Native input focus + Figma Focus state visuals | Confirmed |
| Disabled behavior | Not shown in Figma variants | Native disabled: grayed out, non-interactive | AI proposal: standard disabled styling |

## 3. Existing components and change scope

- Same-role existing components: `SelectInput` (similar structure: label + field + icon)
- Existing patterns reused: label above field, flex-col layout, semantic token references, BEM class naming
- New component needed: no existing text Input component
- Files to create:
  - `src/components/Input/Input.tsx`
  - `src/components/Input/Input.css`
  - `src/components/Input/Input.stories.tsx`
  - `src/components/Input/index.ts`
- No existing consumers affected (new component)

## 4. Nested parts

No nested Figma component instances found. The icon slot accepts any ReactNode via prop. The error icon (circle with exclamation) is drawn inside this component from the Figma SVG.

## 5. Figma state/size matrix

| Figma node / combo | Read basis | Event or persistent state | Apply area | Different from base | Icon | Code/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 208:2061: Default, Default, no label, no helper, no icon · 520×51 | read | :default | border 1px | base | none | `.ds-input__field` | ✓ |
| 208:2131: Hover, Default, no label, no helper, no icon · 520×51 | read | :hover | same as Default | none | none | `:hover` | ✓ |
| 208:2154: Focus, Default, label, no helper, no icon · 522×61 | read (base) | :focus-visible | border 2px #222 | border width+color | none | `:focus-visible` | ✓ |
| 208:2147: Filled, Default, no label, no helper, no icon · 522×53 | read | has value | border 2px #222, text #222 | border+text color | cursor line (decorative) | `[data-filled]` | ✓ |
| 208:2060: Default, Error, label, helper, icon · 520×90 | read | error persistent | border #C13515, bg #FEF8F6, error msg | border+bg+error row | calendar + error | `[data-error]` | ✓ |
| 208:2130: Hover, Error, label, helper, icon · 520×90 | read | :hover + error | same as Error | none | same | `:hover[data-error]` | ✓ |
| 208:2156: Focus, Error, label, helper, icon · 520×90 | read | :focus-visible + error | border #C13515 2px | border 2px | same | `:focus-visible[data-error]` | ✓ |
| 208:2138: Filled, Error, label, helper, icon · 520×92 | read | filled + error | border #C13515 2px, text #222 | border 2px+filled text | same | `[data-filled][data-error]` | ✓ |
| All 32 other variants | read | combinations of label/helper/icon | structural only | height/gap changes | icon present/absent | conditional rendering | ✓ |

- Focus ring: 2px solid border around the input box itself (not an outer ring). Confirmed from Figma: Focus state changes border from 1px to 2px and color from #B0B0B0 to #222222.
- Figma does not have: Disabled state. AI proposes standard disabled styling (reduced opacity or gray background).
- Hover state has no visual difference from Default in Figma (same border color/width). CSS :hover will be defined for future use but matches Default.

## 6. Color/alpha/token mapping

| Element / state | Figma value / alpha | primitive | semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Border (Default/Hover) | #B0B0B0 | neutral-06 | --color-image-placeholder | var(--color-image-placeholder) | ✓ | |
| Border (Filled/Focus) | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | |
| Border (Error) | #C13515 | error-02 | --color-danger | var(--color-danger) | ✓ | |
| Label text | #717171 | neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✓ | |
| Placeholder text | #717171 | neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✓ | |
| Filled input text | #222222 | shade-02 | --color-text | var(--color-text) | ✓ | |
| Helper text | #717171 | neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✓ | |
| Error message text | #C13515 | error-02 | --color-danger | var(--color-danger) | ✓ | |
| Error icon | #C13515 | error-02 | --color-danger | var(--color-danger) | ✓ | |
| Error background | #FEF8F6 | error-01 | **--color-danger-bg (NEW)** | var(--color-danger-bg) | needs new token | Q-01 resolved |
| Trailing icon color | inherits | — | currentColor | currentColor | ✓ | Icon color from parent |

- Error background #FEF8F6 = primitive `--color-error-01`. New semantic token `--color-danger-bg` added (chosen in chat).
- Token addition requires: `docs/plans/tokens.md` update → `pnpm ds:apply-token-plan --prepare` → approval → apply.

## 7. Icons and assets

| Asset / Figma node | Source path / hash | Size / color / stroke | Appears in | Confirmed |
|---|---|---|---|---|
| imgCalendarToday | http://localhost:3845/assets/8b0cc0a000a80cf2aec36e7ce82937dd11c1c478.svg | 16×16, currentColor | Icon=on variants (trailing icon example) | ✓ — drawn as inline SVG from Figma paths |
| imgVector (error) | http://localhost:3845/assets/868c79c8f4d2a42d208405e4768c35339ae0b138.svg | 16×16, #C13515 | Status=Error variants (error indicator) | ✓ — drawn inside this part |
| imgLine2 (cursor) | http://localhost:3845/assets/def73d198a5c6398b7a9d7c3b7c3ee0c219f1.svg | 19×1 (vertical line) | Filled variants (cursor indicator) | Decorative — not needed in real component (native cursor handles this) |

- Calendar icon: example of trailing icon. Component accepts any ReactNode via `icon` prop.
- Error icon: always shown when error message is present. Drawn as inline SVG.
- Cursor line (imgLine2): Figma decoration showing text cursor position. Not implemented — native `<input>` provides cursor.

## 8. Public API

| Prop / event | Basis | Default / allowed | Real behavior | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `label?: string` | Figma label text | undefined | Renders 12px label above input | N/A | ✓ |
| `placeholder?: string` | Figma placeholder text | undefined | Native input placeholder | N/A | ✓ |
| `icon?: ReactNode` | Figma trailing icon slot | undefined | Renders trailing icon inside input box | N/A | ✓ (generic trailing icon) |
| `helperText?: string` | Figma helper text | undefined | Renders 16px text below input | N/A | ✓ |
| `error?: string` | Figma error message + status | undefined | Shows error message with icon, switches border/bg | N/A | ✓ |
| `disabled?: boolean` | AI proposal | false | Native disabled + gray styling | Native disabled | ✓ |
| `value?: string` | Standard input | undefined | Controlled value | N/A | ✓ |
| `defaultValue?: string` | Standard input | undefined | Uncontrolled default | N/A | ✓ |
| `onChange?: (e) => void` | Standard input | undefined | Change callback | N/A | ✓ |
| extends `InputHTMLAttributes` | Standard | — | id, className, name, type, etc. | N/A | ✓ |

## 9. Q&A and user decisions

| ID | Item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Component name | Input / TextInput / TextField | Input (chosen in chat) | resolved |
| Q-02 | Icon role | Generic trailing icon / Calendar-specific / Ask later | Generic trailing icon (chosen in chat) | resolved |
| Q-03 | Error background token | New --color-danger-bg / Use --color-error-01 directly / Skip | New --color-danger-bg (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state + canvas bg | 1px border #B0B0B0, white bg | computed style in Storybook iframe | |
| All 4 states × 2 statuses | Correct border/bg/text colors | Storybook stories + computed style | |
| Label/helper/icon presence | Correct height/gap/structure | DOM inspection | |
| Error state visuals | border #C13515, bg #FEF8F6, error msg with icon | computed style + DOM | |
| Focus state | 2px border, correct color | :focus-visible in Storybook | |
| Filled state | 2px border, text color #222 | [data-filled] attribute | |
| Disabled state | Non-interactive, grayed | :disabled styling | |
| Keyboard: Tab to input | Focus ring appears | Tab key in play function | |
| Icon click-through | Clicking icon area focuses input | userEvent.click | |
| Error icon identity | Inline SVG matches Figma paths | DOM comparison | |
| Token: --color-danger-bg | #FEF8F6 | computed style | |
| Commands | All pass | `pnpm ai:check Input`, `pnpm ai:verify Input`, `pnpm typecheck`, `pnpm ds:guard` | |

## 11. User review

- Component name: Input
- Icon: generic trailing icon via ReactNode prop
- Error bg: new semantic token --color-danger-bg → --color-error-01
- Second component (208:2718): pending — user needs to send link separately for hook pre-analysis
- Token addition: requires separate token plan step before implementation

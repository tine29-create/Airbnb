---
kind: component
component: RadioButton
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=213-1943&m=dev
facts_complete: true
open_questions: 0
---

# RadioButton — Component Implementation Plan (Revision 2)

> Revision 1 covered the bare radio circle (node 213:1944). Revision 2 extends the component to match node 213:1943 "Radio Buttons with Labels": adds `subText` support and updates label typography.

## 1. Request and rules applied

- **Task:** Extend the existing RadioButton to implement "Radio Buttons with Labels" from Figma (node 213:1943) and update Storybook stories.
- **Rules read:** `docs/ai-component-workflow.md` v1.0 / R01–R09
- **Spec read:** `docs/ai-design-system-spec.md` v1.1
- **Figma file / node / read time:** `Yvuke9Yj73aW5x1SL6fWSL` node `213:1943`, read by hook (current session)
- **Token baseline:** `src/tokens/tokens.css` (current, includes Gray_02/10 primitive)

## 2. Component role and AI interpretation

| Item | Confirmed fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma: "Radio Buttons with Labels" — radio circle + optional label + optional subtext | Same RadioButton role as rev 1. Adds `subText` prop for description text below the label. | Carried from rev 1 |
| Clickable area | 24×24 base; 32×32 focus | Unchanged from rev 1 | Carried |
| Click / selection | Status=Unchecked ↔ Status=Checked | Native radio behavior, unchanged | Carried |
| Keyboard / focus | Focus variants (32×32 ring) | `:focus-visible` ring, unchanged | Carried |
| Disabled | User-confirmed in rev 1 | Unchanged | Carried |
| Subtext | Figma: Subtext=on variants show 14px text below 16px label | New `subText` prop. Text container uses column layout with 4px gap. | New in rev 2 |

## 3. Existing components and change scope

- **Same-role existing component:** `RadioButton` at `src/components/RadioButton/` (created in rev 1).
- **Similar pattern:** `Checkbox` at `src/components/Checkbox/` — already supports `subText` prop. RadioButton follows the same pattern.
- **Modification needed:** Extend existing RadioButton with `subText` support and label typography update.
- **Files to change:**
  - `src/components/RadioButton/RadioButton.tsx` — add `subText` prop, update label rendering
  - `src/components/RadioButton/RadioButton.css` — add subtext styles, update label font size, adjust layout
  - `src/components/RadioButton/RadioButton.stories.tsx` — add subtext stories, update Matrix
- **No new files needed.**

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Radio Button (213:1615) | unknown | none confirmed | Subtext=off variants (213:1934, 213:1938, 213:1941, 213:1932, 213:1933, 213:1931) | none — drawn inside this part (CSS circle) | confirmed |
| Boxes (213:1901) | unknown | none confirmed | Subtext=on Hover variants (213:1937, 213:1942) | none — drawn inside this part (CSS circle) | confirmed |

**Resolution:** Both instances are the radio circle visual drawn inside this component's own CSS. The Subtext=off variants expose the circle as a "Radio Button" named instance; the Subtext=on variants name the same visual "Boxes". The Figma SVG assets for the Subtext=on checked states (imgBoxes) show a checkbox-style rounded rectangle with checkmark, which is a Figma inconsistency — the implementation uses the correct radio circle visual (filled circle + white dot) from the Subtext=off SVG assets (imgStateDefaultStatusChecked).

- No external kit parts are imported.

## 5. Figma states — full list

All variants are Size=Medium. No other sizes exist in Figma.

**Subtext=off (no description text):**

| Node ID / combination | Event or persistent state | Layout | Difference from base | Code / CSS |
|---|---|---|---|---|
| 213:1934 · Default · Unchecked · 93×24 | Base state | center-aligned, gap 12px | White circle, 1px #DDDDDD border | Default CSS |
| 213:1938 · Default · Checked · 93×24 | Persistent: checked | center-aligned, gap 12px | Filled #222222, white 8px dot | `:checked` |
| 213:1941 · Hover · Unchecked · 93×24 | `:hover` | center-aligned, gap 12px | Border → #222222 | `:hover` |
| 213:1932 · Hover · Checked · 93×24 | `:hover` + checked | center-aligned, gap 12px | No change from Default Checked | `:hover:checked` |
| 213:1933 · Focus · Unchecked · 101×32 | `:focus-visible` | center-aligned, gap 12px | 32×32 outer ring, 2px #222222 border | `::after` pseudo |
| 213:1931 · Focus · Checked · 101×32 | `:focus-visible` + checked | center-aligned, gap 12px | Outer ring + filled circle | `::after` + `:checked` |

**Subtext=on (with description text):**

| Node ID / combination | Event or persistent state | Layout | Difference from base | Code / CSS |
|---|---|---|---|---|
| 213:1939 · Default · Unchecked · 360×42 | Base state | top-aligned (items-start), gap 16px | Same circle; label 16px + subtext 14px | Default CSS + subtext |
| 213:1940 · Default · Checked · 360×42 | Persistent: checked | top-aligned, gap 16px | Filled circle | `:checked` |
| 213:1937 · Hover · Unchecked · 360×42 | `:hover` | top-aligned, gap 16px | Border → #222222 | `:hover` |
| 213:1942 · Hover · Checked · 360×42 | `:hover` + checked | top-aligned, gap 16px | No change from Default Checked | `:hover:checked` |
| 213:1936 · Focus · Unchecked · 368×42 | `:focus-visible` | top-aligned, gap 16px | 32×32 outer ring | `::after` pseudo |
| 213:1935 · Focus · Checked · 368×42 | `:focus-visible` + checked | top-aligned, gap 16px | Outer ring + filled circle | `::after` + `:checked` |

**Layout details (from Figma code):**
- Subtext=off: `display:flex; gap:12px; align-items:center`
- Subtext=on: `display:flex; gap:16px; align-items:flex-start`; text container has `gap:4px; padding-top:2px`

**Focus ring:** 32×32 outer box, 2px border in #222222, inner 24×24 circle. Implemented as `::after` pseudo-element (same pattern as rev 1 and Checkbox).

**States not in Figma:** Disabled (user-confirmed in rev 1).

## 6. Color · alpha · token mapping

| Element / state | Figma value | Primitive | Semantic / role | CSS value | Match? |
|---|---|---|---|---|---|
| Unchecked circle fill | #FFFFFF | --color-shade-01 | --color-bg | #FFFFFF | ✅ |
| Unchecked circle border (Default) | #DDDDDD | --color-neutral-03 | --color-border | #DDDDDD | ✅ |
| Checked circle fill | #222222 | --color-shade-02 | --color-text | #222222 | ✅ |
| Checked circle border | #222222 | --color-shade-02 | --color-text | #222222 | ✅ |
| Checked inner dot | #FFFFFF | --color-shade-01 | --color-bg | #FFFFFF | ✅ |
| Hover border | #222222 | --color-shade-02 | --color-text | #222222 | ✅ |
| Focus ring border | #222222 | --color-shade-02 | --color-text | #222222 | ✅ |
| Label text | #222222 | --color-shade-02 | --color-text | #222222 | ✅ |
| Subtext | #5E5E5E | --color-neutral-08 | --color-text-tertiary | #5E5E5E | ✅ |
| Disabled border | — | --color-neutral-05 | --color-text-disabled | #C2C2C2 | ✅ (rev 1) |

**Note:** The pre-analysis mentions border #C2C2C2 for the inner element, but the actual SVG assets show the radio circle border as #DDDDDD. The #C2C2C2 value appears in the "Boxes" inner layer code (a checkbox-style square in Subtext=on variants), not in the radio circle SVG. The implementation uses the SVG source values.

- No new tokens needed. All values map to existing semantic tokens.

## 7. Source icons and assets

| Asset | Source | Size · color · stroke | Appears in | Confirmed? |
|---|---|---|---|---|
| Unchecked circle | SVG: circle cx=12 cy=12 r=11.5, fill=white, stroke=#DDDDDD | 24×24, 1px stroke | All Unchecked states | ✅ |
| Checked circle | SVG: circle r=11.5 fill=#222222 stroke=#222222; circle r=4 fill=white | 24×24, 8px dot | All Checked states | ✅ |
| Hover unchecked | SVG: circle fill=white, stroke=#222222 | 24×24 | Hover Unchecked | ✅ |
| Focus ring | 32×32 outer, 2px border #222222 | 32×32 | Focus states | ✅ |

All visuals drawn with CSS (no external images). The checked dot is a `<span>` inside the circle.

## 8. Public API and real behavior

| Prop / event | Basis | Default · allowed | Behavior | Confirmed? |
|---|---|---|---|---|
| `subText` | Figma: Subtext variant | `undefined` | Description text below label. 14px, --color-text-tertiary. | New in rev 2 |
| `items[].subText` | Figma: Subtext in group mode | `undefined` | Per-item subtext in group mode. | New in rev 2 |
| All rev 1 props | Rev 1 plan | — | Unchanged (label, items, selected, defaultSelected, onSelectedChange, orientation, disabled, etc.) | Carried |

## 9. Q&A and user decisions

| Q-ID | Item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 (rev 1) | Focus ring color | A) --color-text ✅ · B) --color-primary · C) Leave out | --color-text | resolved |
| Q-02 (rev 1) | Label support | A) Yes ✅ · B) No | Yes | resolved |
| Q-03 (rev 1) | Disabled state | A) Yes ✅ · B) No | Yes | resolved |

## 10. Verification plan

| Check | Expected | Method |
|---|---|---|
| Default Unchecked | White circle, 1px #DDDDDD border, 24×24 | Computed style |
| Default Checked | Filled #222222, white 8px dot | Computed style |
| Hover Unchecked | Border → #222222 | Playwright hover |
| Focus ring | 32×32, 2px border #222222 | Playwright Tab |
| Subtext layout | Top-aligned, 16px gap, subtext 14px --color-text-tertiary | Computed style |
| No-subtext layout | Center-aligned, 12px gap | Computed style |
| Click behavior | Click selects, native radio group | `userEvent.click` |
| Disabled | Cannot click, grayed out | `userEvent.click` |
| Type check | No errors | `pnpm typecheck` |
| Guard | G1–G16 pass | `pnpm ds:guard` |
| ai:check | Passes | `pnpm ai:check RadioButton` |
| ai:verify | All stories render/play | `pnpm ai:verify RadioButton` |

## 11. User review

- Rev 1 decisions: Q-01 → --color-text; Q-02 → yes label; Q-03 → yes disabled
- Rev 2 changes: Added subText support, updated label to 16px, resolved nested parts
- Figma inconsistency noted: Subtext=on checked SVGs show checkbox visuals; implementation uses correct radio circles

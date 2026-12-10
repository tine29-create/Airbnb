---
kind: component
component: Tabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/KgDzCHDACTgd5dUPczSbgN/Assignment-2---Airbnb-UI-Kit--Community-?node-id=237-2219
facts_complete: true
open_questions: 0
---

# Tabs — Pill variant

> Adds `variant="pill"` to the existing Tabs component. No new component, no new files.

## 1. Request and rules

- **Request:** Implement the Pill Tabs from Figma (node 237:2219) as a new variant of the existing Tabs component and add a Storybook story.
- **Common rules read:** `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1
- **Figma file / node / read time:** Assignment-2 Airbnb UI Kit · 237:2219 · kit cache current
- **Token baseline:** `src/tokens/tokens.css` (current)
- **User decision:** Add "pill" as a variant of existing Tabs (chosen in chat)

## 2. Component role and AI interpretation

| Item | Confirmed fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Part role | Segmented control with 2+ pill-shaped tabs in a rounded container (Figma 237:2219) | Same tablist/tab/tabpanel pattern as existing Tabs; visual difference only | Confirmed: new variant |
| Clickable area | Each tab button fills equal width inside the container | `<button role="tab">` — same as existing | Confirmed |
| Click / selection | One tab selected at a time; selected tab has white bg + shadow | Automatic activation on click + arrow keys (same as existing) | Confirmed |
| Keyboard / focus | Roving tabindex; Focus state in Figma shows focus ring on unselected tab | Arrow keys move selection; `:focus-visible` shows border + bg on the focused tab | Confirmed |
| Disabled | Not shown in Figma | Use native `disabled` attribute (same as existing) | Confirmed |

## 3. Existing component and change scope

- **Existing:** `src/components/Tabs/Tabs.tsx` — exports `Tabs` with `variant: "line" | "contained" | "underline"`
- **Change:** Add `"pill"` to `TabsVariant` type; add CSS block `.ds-tabs--pill` in `Tabs.css`; add `Pill` story in `Tabs.stories.tsx`
- **Files to change:**
  - `src/components/Tabs/Tabs.tsx` — type + variant class (2 lines)
  - `src/components/Tabs/Tabs.css` — new `.ds-tabs--pill` CSS block
  - `src/components/Tabs/Tabs.stories.tsx` — new `Pill` story
- **Existing consumers:** Not affected (additive change, no existing behavior modified)

## 4. Nested parts

No nested Figma instances. The tab buttons are internal layers of the Pill Tabs set, not separate components.

## 5. Figma states — full list

| Node / combo | Read basis | Event or persistent state | Applied to | Differs from base | Icon | Code / CSS link | Status |
|---|---|---|---|---|---|---|---|
| 237:2217 · Default | facts file | Persistent: initial render | Root + all tabs | — | No | Container bg, selected tab white+shadow | confirmed |
| 237:2216 · Hover | facts file + code | `:hover` on unselected tab | Unselected tab bg changes to white | bg added | No | `:hover` on `.ds-tabs__tab` | confirmed |
| 237:2218 · Focus | facts file + code | `:focus-visible` on unselected tab | Tab gets bg #F7F7F7 + 2px border #222 | bg + border added | No | `:focus-visible` on `.ds-tabs__tab` | confirmed |

- **Focus ring scope:** Around the individual focused tab button only (2px solid border, not outline)
- **States not in Figma:** Hover on selected tab (no change — selected tab keeps white bg + shadow); disabled; active/pressed
- **Missing reads:** None for in-scope variants

## 6. Color · alpha · design token mapping

| Element / state | Figma value / variable | Primitive | Semantic / role | CSS value | Value match | Notes |
|---|---|---|---|---|---|---|
| Container bg (all states) | #EBEBEB / Neutral 02 | --color-neutral-02 | --color-surface-viewed | var(--color-surface-viewed) | exact | — |
| Tab text (all states) | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | exact | — |
| Selected tab bg | #FFFFFF / Shade 01 | --color-shade-01 | --color-surface | var(--color-surface) | exact | — |
| Unselected tab hover bg | #FFFFFF / Shade 01 | --color-shade-01 | --color-surface | var(--color-surface) | exact | — |
| Unselected tab focus bg | #F7F7F7 / Neutral 01 | --color-neutral-01 | --color-surface-raised | var(--color-surface-raised) | exact | — |
| Unselected tab focus border | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | exact | — |
| Selected tab shadow | 0px 6px 8.5px rgba(0,0,0,0.08) | — | — | var(--shadow-md) = 0 4px 12px rgba(0,0,0,.08) | approximate | Closest existing semantic shadow; blur differs (8.5 vs 12) |

- **Container fill vs parent background:** Container bg #EBEBEB is the component's own fill, not inherited from a parent canvas
- **Same value, multiple candidates:** #222222 maps to `--color-text` (semantic role for text/border), not `--color-shade-02` directly (primitive)
- **No new tokens needed** — all colors map to existing semantic tokens

## 7. Icons and assets

No icons in any state. Confirmed from facts file: "no SVG found" in all three variants.

## 8. Public API and behavior

No API changes. The pill variant reuses the existing `TabsProps`:

| Prop / event | Used by pill | Default | Behavior | Keyboard / disabled | Status |
|---|---|---|---|---|---|
| variant | yes | "line" | `"pill"` selects pill CSS | — | confirmed |
| items | yes | [] | Tab labels + content | — | confirmed |
| defaultTab | yes | first non-disabled | Initial selection | — | confirmed |
| onTabChange | yes | — | Fires on selection change | Click + arrow keys | confirmed |
| size | ignored for pill | "md" | Pill has one size from Figma | — | confirmed |
| orientation | ignored for pill | "horizontal" | Pill is horizontal only | — | confirmed |
| disabled (on item) | yes | false | Native disabled on tab button | Skipped by arrow keys | confirmed |

**Typography (from Figma):**
- Font: `--font-type-body-copy-14pt-semibold` ("SF Pro", fallback `--font-sans`)
- Size: `--text-type-body-copy-14pt-semibold` (14px)
- Weight: `--font-weight-type-body-copy-14pt-semibold` (590)
- Line height: 100% (from Figma; `line-height: 1` in CSS)

## 9. Q&A and user decisions

| ID | Item | Choices / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | New variant of Tabs or separate component? | "New pill variant of Tabs" (reuses API, ARIA, roving tabindex) vs "Separate PillTabs component" (own files, own API) | New pill variant of Tabs (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| Default state visuals | Container #EBEBEB, selected tab white + shadow, text #222 | Storybook render + computed style | `ai:verify` |
| Hover state | Unselected tab bg → white on `:hover` | Playwright real pointer hover | `ai:verify` |
| Focus state | Focused tab gets bg #F7F7F7 + 2px border #222 | Tab key + `:focus-visible` | `ai:verify` |
| Selection behavior | Click switches selected tab; shadow follows | `play` with `userEvent.click` + assertion | `ai:verify` |
| Keyboard navigation | Arrow keys move selection; roving tabindex | `play` with `userEvent.keyboard` | `ai:verify` |
| Disabled tab | Not selectable, skipped by arrows | `play` with `fn()` click assertion | `ai:verify` |
| Type / guard / lint | No errors | `pnpm typecheck && pnpm ds:guard` | CLI output |
| Required commands | All pass | `pnpm ai:check Tabs && pnpm ai:verify Tabs && pnpm typecheck && pnpm ds:guard` | CLI output |

## 11. Implementation notes

**CSS structure (`.ds-tabs--pill`):**
```
.ds-tabs--pill                   → container: bg, radius, padding, inline-flex, shadow
.ds-tabs--pill .ds-tabs__list    → no border-bottom, gap: 0
.ds-tabs--pill .ds-tabs__tab     → flex:1, padding 8px 12px, radius full, font tokens, transition
.ds-tabs--pill .ds-tabs__tab[aria-selected="true"]
                                 → bg --color-surface, shadow --shadow-md, color --color-text
.ds-tabs--pill .ds-tabs__tab:hover:not(:disabled):not([aria-selected="true"])
                                 → bg --color-surface
.ds-tabs--pill .ds-tabs__tab:focus-visible
                                 → bg --color-surface-raised, border 2px solid --color-text, outline 0
.ds-tabs--pill .ds-tabs__panel   → same as default (inherited)
```

**TSX change:** Add `"pill"` to `TabsVariant` union type. The existing class builder `ds-tabs--${variant}` handles the rest automatically.

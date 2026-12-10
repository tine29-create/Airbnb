---
kind: component
component: SelectInput
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=233-1865
facts_complete: true
open_questions: 0
---

# SelectInput 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma "Drop Down" 컴포넌트 구현 + Storybook story
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점·캐시 여부: Yvuke9Yj73aW5x1SL6fWSL / 233:1865 / pre-analysis cache
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` (source 43455a49945f140a)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma "Drop Down": 테두리 프레임, 플레이스홀더 텍스트,-chevron 아이콘, 선택적 leading icon, 선택적 floating label, 로딩 상태 | SelectInput: 선택형 입력 필드. 클릭하면 드롭다운 메뉴가 열림. 기존 Dropdown 과는 별개 새 컴포넌트 | A: SelectInput, 드롭다운 메뉴 오픈 (chosen in chat) |
| 누를 수 있는 영역 | Frame (233:1753): 520×51~69, border, rounded-8px | 프레임 전체가 `<button>` trigger. 테두리·모서리·패딩 포함 클릭 가능 | 확정 |
| 클릭/선택/열림 동작 | Figma 에는 메뉴 스크린샷 없음 | 클릭 → 드롭다운 목록 토글. 항목 선택 → 목록 닫기 + 값 업데이트. 선택된 항목 텍스트 영역에 표시 | A: 드롭다운 메뉴 오픈 (chosen in chat) |
| 키보드·포커스 범위 | Focus state: border #222222 (Figma 233:1854, 233:1864, 233:1855) | Tab → trigger 에 focus. ArrowDown/Up → 목록 탐색. Enter/Space → 선택 또는 토글. Escape → 닫기. Home/End → 첫/마지막 항목 | 확정 |
| disabled 동작 | Figma 에 Disabled variant 없음 | `disabled` prop 지원. trigger `disabled` 처리, 목록 오픈 불가 | 확정 |
| Loading 동작 | Loading state: ellipsis 애니메이션, chevron 없음 | `loading` prop 지원. trigger 비활성화, ellipsis 표시, chevron 숨김, 목록 오픈 불가 | A: not clickable (chosen in chat) |
| Leading icon | Figma "CC icon": Icon=On 일 때만 나타남 (233:1858, 233:1862, 233:1864) | `icon` prop: ReactNode 를 받는 configurable slot. Figma 의 CC icon 은 한 예시 | A: configurable leading icon (chosen in chat) |
| Chevron | Base code 의 imgIcon: 16×16 chevron-down, 모든 non-loading state 에 존재 | 항상 표시 (select input 의 정체성). Loading 시 숨김. Figma SVG 와 동일한 경로 사용 | 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `Dropdown` (src/components/Dropdown/) — combobox + listbox 패턴
- 기존 props·stories에서 확인한 지원 범위: label, items, value, defaultValue, placeholder, helperText, disabled, invalid, onValueChange, keyboard navigation
- 기존 원본 수정 또는 새 부품이 필요한 이유: Figma "Drop Down" 은 기존 Dropdown 과 시각/API 가 다름 (leading icon slot, loading state, floating label, border 색상). 새 컴포넌트로 구현
- 변경할 파일:
  - `src/components/SelectInput/SelectInput.tsx` (신규)
  - `src/components/SelectInput/SelectInput.css` (신규)
  - `src/components/SelectInput/SelectInput.stories.tsx` (신규)
- 승인된 변경에서 영향받는 기존 사용처: 없음 (신규 컴포넌트)

## 4. Nested parts

Nested Figma instance 없음. Figma 프레임 내부의 모든 레이어 (Text, Label, Icon, CC icon, ellipsis) 는 이 컴포넌트의 내부 레이어이며 별도 kit 부품이 아님.

- Confirmed absence of nested instances: Figma part 233:1865 의 직속 자식에 kit component instance 가 없음. 모든 레이어가 이 부품의 내부 요소.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 233:1856: Default, Label=Off, Icon=Off | facts read | 기본 상태 | trigger frame | base (border #B0B0B0, text #222222) | chevron 만 | `:default` | ✓ |
| 233:1858: Default, Label=Off, Icon=On | facts read | 기본 + leading icon | trigger frame + icon slot | CC icon 추가, padding 16px, height 61px | CC icon + chevron | `icon` prop | ✓ |
| 233:1857: Default, Label=On, Icon=Off | facts read | 기본 + floating label | label + trigger | label "Label" (12px #717171), height 69px | chevron 만 | `label` prop | ✓ |
| 233:1862: Hover, Label=Off, Icon=On | facts read | `:hover` + icon | trigger frame | border 변화 없음 (#B0B0B0 유지) | CC icon + chevron | `:hover` | ✓ |
| 233:1859: Hover, Label=Off, Icon=Off | facts read | `:hover` | trigger frame | border 변화 없음 (#B0B0B0 유지) | chevron 만 | `:hover` | ✓ |
| 233:1861: Hover, Label=On, Icon=Off | facts read | `:hover` + label | trigger + label | text #717171, border 변화 없음 | chevron 만 | `:hover` | ✓ |
| 233:1864: Focus, Label=Off, Icon=On | facts read | `:focus-visible` + icon | trigger frame | border #222222 | CC icon + chevron | `:focus-visible` | ✓ |
| 233:1854: Focus, Label=Off, Icon=Off | facts read | `:focus-visible` | trigger frame | border #222222 | chevron 만 | `:focus-visible` | ✓ |
| 233:1855: Focus, Label=On, Icon=Off | facts read | `:focus-visible` + label | trigger + label | border #222222, text #717171 | chevron 만 | `:focus-visible` | ✓ |
| 233:1863: Loading, Label=On, Icon=Off | facts read | loading + label | ellipsis + label | ellipsis replaces content, chevron 없음 | 없음 | `loading` prop | ✓ |
| 233:1860: Loading, Label=On, Icon=On | facts read | loading + label + icon | ellipsis + label + icon | ellipsis replaces content, chevron 없음 | CC icon 만 | `loading` prop | ✓ |
| 233:1853: Loading, Label=Off, Icon=Off | facts read | loading | ellipsis | ellipsis replaces content, chevron 없음 | 없음 | `loading` prop | ✓ |

- Focus 링이 감싸는 정확한 범위와 근거: Frame (233:1753) 전체 — border 색이 #B0B0B0 → #222222 로 변화. 접근성을 위해 `focus-visible` outline 도 추가 (2px solid `--color-primary`, offset 2px).
- Figma 에 실제로 없는 상태·조합: Disabled (별도 prop 로 추가), Hover+Label=On+Icon=On (Figma 에 없음 — hover 는 border 변화 없음), Loading+Hover/Focus (loading 시 non-interactive).
- 미조회/실패/잘린 응답: 없음.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Frame border (Default) | #B0B0B0 / Neutral 06 | --color-neutral-06 | --color-image-placeholder | `var(--color-image-placeholder)` | ✓ same value, role matches (placeholder/border) | — |
| Frame border (Focus) | #222222 / Shade 02 | --color-shade-02 | --color-text | `var(--color-text)` | ✓ same value, role matches (focus = text-color border) | — |
| Text/placeholder | #222222 / Shade 02 | --color-shade-02 | --color-text | `var(--color-text)` | ✓ | — |
| Label text | #717171 / Neutral 07 | --color-neutral-07 | --color-text-secondary | `var(--color-text-secondary)` | ✓ | — |
| Chevron stroke | #222222 / Shade 02 | --color-shade-02 | --color-text | `currentColor` (inherit from parent color) | ✓ | — |
| CC icon stroke/fill | #B0B0B0 / Neutral 06 | --color-neutral-06 | --color-image-placeholder | `var(--color-image-placeholder)` | ✓ | — |
| Ellipsis circles | #FFFFFF, #B0B0B0, #222222 | — | — | SVG 원본 색상 유지 (animation) | — | loading indicator, token 매핑 불필요 |
| Surface (frame fill) | (transparent → parent bg) | — | --color-surface | `var(--color-surface)` | ✓ | Figma fill 명시 없음, parent background 따름 |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: frame 배경은 투명 (parent background 보임). CSS 에서 `background: var(--color-surface)` 로 설정.
- 같은 값의 후보가 여러 개일 때 선택 근거: Figma 변수 선언 (Neutral 06 → --color-image-placeholder, Shade 02 → --color-text, Neutral 07 → --color-text-secondary) 그대로 매핑.
- 신규 token: 없음. 기존 semantic token 으로 모두 처리 가능.
- 토큰 생성 경로·검증 계획: 기존 token 만 사용. `pnpm ds:guard` 로 검증.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgIcon (chevron) | 9b05b0fc94cecd10af977dbb40364258ab0f89c8.svg | 16×16, stroke #222222, stroke-width 1.77778, round cap/join | Default/Hover/Focus (all Label/Icon combos) | Loading (all) | ✓ |
| imgCcIcon (leading icon 예시) | fbcd0c256ef9b42b19496324aed2758b05fb8771.svg | 42×31, stroke #B0B0B0, fill #B0B0B0 | Icon=On: Default/Hover/Focus (Label=Off) | Icon=Off, Loading | ✓ |
| imgEllipses (loading) | 333571140cf3aec6843c53229274641f43f24dc1.svg | 36×8, circles #FFF/#B0B0B0/#222 | Loading (all combos) | Default/Hover/Focus | ✓ |

- Chevron (imgIcon): JSX 로 inline SVG 변환. `stroke="currentColor"` → `color: var(--color-text)` 상속. Icon=On/Off 와 무관하게 항상 표시.
- Leading icon: `icon` prop 으로 ReactNode 를 받음. Figma CC icon 은 story 에서 예시로 사용.
- Ellipsis: JSX 로 inline SVG 변환. Loading 시 text/chevron 대신 표시.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| label | Figma Label=On/Off | `undefined` / string | floating label 표시/숨김 | — | ✓ |
| placeholder | Figma "Placeholder text" | `undefined` / string | 선택값 없을 때 텍스트 | — | ✓ |
| icon | Figma Icon=On/Off, configurable | `undefined` / ReactNode | leading icon slot | — | A: configurable (chosen in chat) |
| loading | Figma Loading state | `false` / boolean | ellipsis 표시, trigger 비활성화 | disabled 와 동일 (_non-interactive_) | A: not clickable (chosen in chat) |
| disabled | Standard pattern | `false` / boolean | trigger 비활성화, 목록 오픈 불가 | native `disabled` on button | ✓ |
| items | Dropdown pattern | `[]` / `{value,label,disabled?}[]` | 드롭다운 목록 항목 | — | ✓ |
| value | Controlled value | `undefined` / string | 선택된 값 | — | ✓ |
| defaultValue | Uncontrolled value | `undefined` / string | 초기 선택값 | — | ✓ |
| onValueChange | Selection callback | `undefined` / `(value: string) => void` | 항목 선택 시 호출 | — | ✓ |
| className | Standard | `undefined` / string | root wrapper class | — | ✓ |

- Keyboard: Tab → focus trigger. ArrowDown/Up → 목록 탐색 (focus 이동 없음, aria-activedescendant). Enter/Space → 선택 또는 토글. Escape → 닫기. Home/End → 첫/마지막.
- ARIA: trigger `role="combobox"` `aria-expanded` `aria-haspopup="listbox"` `aria-controls` `aria-activedescendant`. List `role="listbox"`. Options `role="option"` `aria-selected`.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Component name — Figma "Drop Down" conflicts with existing Dropdown | SelectInput / DropDownField / Replace existing Dropdown | SelectInput | resolved |
| Q-02 | Click behavior — Figma shows visual shell only | Opens dropdown menu / Visual shell only / Navigates | Opens dropdown menu | resolved |
| Q-03 | CC icon role — fixed or configurable | Configurable leading icon / Fixed credit card icon | Configurable leading icon | resolved |
| Q-04 | Loading interaction — clickable or not | Not clickable / Still clickable | Not clickable | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | border #B0B0B0 (== `--color-image-placeholder`), text #222222 (== `--color-text`) | `ai:check` + computed style | check pass |
| 모든 상태·크기 | Label on/off, Icon on/off, Loading — 각 조합의 높이·패딩·색 | `ai:verify` matrix story | verify pass |
| Hover state | border 변화 없음 (#B0B0B0 유지) | Playwright real pointer hover | hover test pass |
| Focus state | border #222222 (== `--color-text`) + focus-visible outline | Playwright Tab | focus test pass |
| Loading state | ellipsis 표시, chevron 숨김, trigger 비활성화 | DOM check + disabled assertion | loading test pass |
| 아이콘 노출 조건 | icon prop → leading icon 표시, 없으면 숨김 | DOM check | icon test pass |
| 클릭·선택 기능 | trigger click → 목록 toggle, option click → value update + close | `play` with fn() + userEvent | click test pass |
| 키보드 navigation | Tab/Arrow/Enter/Escape/Home/End | `play` with userEvent.keyboard | keyboard test pass |
| disabled | trigger 비활성화, 목록 오픈 불가 | disabled assertion + click no-op | disabled test pass |
| Nested parts identity | N/A (no nested kit parts) | — | — |
| 공통 규칙 및 기존 사용처 | token·type·regression | `pnpm typecheck`, `pnpm ds:guard` | pass |

필수 명령: `pnpm ai:check SelectInput`, `pnpm ai:verify SelectInput`, `pnpm typecheck`, `pnpm ds:guard`.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-04 답변 완료
- 승인한 revision: —
- 구현 전에 남은 조건: 승인 대기

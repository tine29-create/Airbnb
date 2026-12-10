---
kind: component
component: Textarea
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=208-2718
facts_complete: true
open_questions: 0
---

# Textarea — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma Textarea(208:2718) 구현 및 Storybook 업데이트
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점: Yvuke9Yj73aW5x1SL6fWSL / 208:2718 / 2026-02-14 pre-analysis cache
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` (cc70b6b95712c021)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: multi-line text input with label, border, placeholder, resize grip | Multi-line text input field with optional label, placeholder, helper text, and invalid state | 확정 |
| 누를 수 있는 영역 | Figma: textarea box 661×126, clickable to focus | Entire textarea box is focusable; click focuses the `<textarea>` | 확정 |
| 클릭/선택/열림 동작 | Figma: single base state, no dropdown/popup | Standard textarea behavior — click to focus, type text | 확정 |
| 키보드·포커스 범위 | Figma: standard input behavior | Tab focuses textarea; :focus-visible shows focus ring around the field | 확정 |
| disabled 동작 | Not in Figma, existing starter has it | Native disabled: greyed out, not-allowed cursor, no interaction | 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Textarea/Textarea.tsx` (starter spec)
- 기존 props·stories에서 확인한 지원 범위: size (sm/md/lg), invalid, helperText, label, forwardRef
- 기존 원본 수정 또는 새 부품이 필요한 이유: Figma 디자인에 맞춰 스타일·토큰·구조 업데이트 필요
- 변경할 파일:
  - `src/components/Textarea/Textarea.tsx` — resize grip SVG 추가, 구조 조정
  - `src/components/Textarea/Textarea.css` — Figma 토큰·값으로 전면 업데이트
  - `src/components/Textarea/Textarea.stories.tsx` — Figma 기반 스토리 업데이트
- 승인된 변경에서 영향받는 기존 사용처: Textarea를 import 하는 모든 곳 (prop API 호환 유지)

## 4. Nested parts

No nested Figma instances found. The label is plain text (not a Text kit instance), and the resize grip is a drawn SVG inside this part.

- Confirmed absence of nested instances: Figma facts show only one variant (208:2718) with no child component instances.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 208:2718 Textarea (base) | facts file, 661×171 | Default/idle state | Full component | — | resize grip SVG (always visible) | CSS base styles | 확정 |
| — (hover) | Not in Figma | :hover on field | Border | AI: border darkens | — | `:hover` CSS | 해석 |
| — (focus) | Not in Figma | :focus-visible on field | Border + ring | AI: focus ring | — | `:focus-visible` CSS | 해석 |
| — (disabled) | Not in Figma | `disabled` prop | All | AI: muted colors | — | `:disabled` CSS | 해석 |
| — (invalid) | Not in Figma | `invalid` prop | Border + helper | AI: danger border | — | `[aria-invalid]` CSS | 해석 |
| Size sm/md/lg | User decision to keep existing | size prop | min-height | AI: sm=80, md=126 (Figma), lg=160 | — | `ds-textarea--{size}` | 확정 (user) |

- Focus 링이 감싸는 정확한 범위와 근거: textarea field box only (not the label or helper), via `:focus-visible` outline
- Figma에 실제로 없는 상태·조합: hover, focus, disabled, invalid — all AI interpretation, based on Input component patterns and standard form conventions
- 미조회/실패/잘린 응답: none

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Label text | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | ✓ | — |
| Border | #B0B0B0 / Neutral 06 | --color-neutral-06 | --color-image-placeholder | var(--color-image-placeholder) | ✓ | — |
| Placeholder text | #717171 / Neutral 07 | --color-neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✓ | — |
| Field text | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | ✓ | — |
| Background | white (implied) / Shade 01 | --color-shade-01 | --color-surface | var(--color-surface) | ✓ | — |
| Resize grip stroke | #717171 / Neutral 07 | --color-neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✓ | — |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: textarea background is white (#FFFFFF = --color-surface), distinct from any page background
- 같은 값의 후보가 여러 개일 때 선택 근거: all colors map to Figma-declared semantic variables — no inference needed
- 신규 token: none needed — all values covered by existing semantic tokens
- 토큰 생성 경로·검증 계획: no new tokens; existing tokens used directly

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일-벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgGroup1 (resize grip) | `http://localhost:3845/assets/7196766348ae0282b1813a5a6b6130022f6fa6d3.svg` | 7.53×7.53, stroke #717171 (0.75px), two diagonal lines | base (always visible at bottom-right) | — | 확인 |

Resize grip SVG (JSX-converted):
```jsx
<svg width="8" height="8" viewBox="0 0 7.53 7.53" fill="none" aria-hidden focusable="false">
  <path d="M7.265 0.265L0.265 7.265" strokeWidth="0.75" stroke="currentColor"/>
  <path d="M7.265 4.265L4.265 7.265" strokeWidth="0.75" stroke="currentColor"/>
</svg>
```

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| label | Figma label text, existing API | `string?`, default none | Renders `<label>` above textarea | N/A | 확정 |
| placeholder | Figma "Optional placeholder text" | `string?` | Native textarea placeholder | N/A | 확정 |
| size | Existing API, user decision | `"sm" \| "md" \| "lg"`, default `"md"` | Controls min-height of field | N/A | 확정 |
| invalid | Existing API | `boolean`, default `false` | Sets aria-invalid, danger border | N/A | 확정 |
| helperText | Existing API | `string?` | Renders help text below field | N/A | 확정 |
| disabled | Native HTML, existing API | `boolean`, default `false` | Native disabled behavior | Tab skips, not-allowed cursor | 확정 |
| value / defaultValue | Native HTML | controlled/uncontrolled | Standard textarea value | N/A | 확정 |
| onChange / onBlur / onFocus | Native HTML | event handlers | Standard textarea events | N/A | 확정 |
| rows | Native HTML | `number?` | Native textarea rows | N/A | 확정 |
| ref | Existing API | `Ref<HTMLTextAreaElement>` | Forwarded to `<textarea>` | N/A | 확정 |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma only shows base variant; existing has size variants + invalid | Keep / Remove both / Keep sizes drop invalid | Keep them | resolved |
| Q-02 | Figma shows custom resize grip SVG | Custom SVG + CSS resize / Native resize / Fixed no resize | Custom SVG grip + CSS resize | resolved |
| Q-03 | Figma shows fixed 126px height | Fixed height / Auto-grow | No, fixed height | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | White bg, #B0B0B0 border, 18px semibold label, 16px placeholder | computed style / Storybook | Colors match tokens |
| 모든 상태·크기 | sm/md/lg heights, hover/focus/disabled/invalid visuals | 실제 iframe / computed style | Each state renders correctly |
| 아이콘과 노출 조건 | Resize grip always visible at bottom-right | DOM check | SVG present |
| 클릭·입력·선택 등 기능 | Focus, type, blur work | Storybook play with userEvent | play passes |
| disabled / Tab / Focus | Tab focuses textarea, disabled blocks | 실제 키보드·콜백 확인 | play passes |
| Nested parts identity | N/A — no nested parts | — | — |
| 공통 규칙 및 기존 사용처 | No type errors, no token violations | `pnpm typecheck`, `pnpm ds:guard`, `pnpm ai:check Textarea` | All pass |

필수 명령: `pnpm ai:check Textarea`, `pnpm ai:verify Textarea`, `pnpm typecheck`, `pnpm ds:guard`

## 11. 구현 요약

### CSS 변경 사항
- **Label**: `--text-body-2` → `--text-type-body-copy-18pt-semibold`, weight `--font-weight-type-body-copy-18pt-semibold` (590), color `--color-text`
- **Field border**: `--color-border-strong` → `--color-image-placeholder`
- **Field background**: `--color-surface-raised` → `--color-surface`
- **Field font**: `--text-body-2` → `--text-type-body-copy-16pt-regular`, weight `--font-weight-type-body-copy-16pt-regular`
- **Field padding**: 10px (matching Figma: ml-[10px] mt-[10px])
- **Gap label→field**: 24px (6 × --spacing)
- **Size heights**: sm=80px, md=126px (Figma), lg=160px
- **Resize**: `resize: vertical` + custom grip SVG positioned absolute bottom-right
- **Placeholder**: `color: var(--color-text-secondary)`
- **Focus**: `:focus-visible` outline with `--color-primary`
- **Invalid**: border `--color-danger`, border-width `--border-width-thick`

### TSX 변경 사항
- Add resize grip SVG inside the field wrapper
- Wrap textarea in a container div for positioning the grip
- Maintain existing prop API (label, size, invalid, helperText, disabled, forwardRef)

### Stories 변경 사항
- Update default args to match Figma (label "Message the host", placeholder "Optional placeholder text")
- Add Interaction story with play function (focus, type, blur)
- Keep Matrix story for size comparison
- Add Disabled story with play assertion

## 12. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01 keep variants, Q-02 custom SVG grip, Q-03 fixed height
- 승인한 revision: —
- 구현 전에 남은 조건: user approval

---
kind: component
component: Toggle
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Yvuke9Yj73aW5x1SL6fWSL/Airbnb-UI-Kit--Community-?node-id=218-1869
facts_complete: true
open_questions: 0
---

# Toggle — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma "Toggle with Labels"(218:1869) 디자인에 맞게 기존 Toggle 컴포넌트를 업데이트하고 Storybook을 갱신한다.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md`(토큰·API 규칙)
- Figma 파일·노드·조회 시점: `Yvuke9Yj73aW5x1SL6fWSL` · 218:1869 · pre-analysis cache
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css`(current)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자 확정 |
|---|---|---|---|
| 부품의 역할 | Figma "Toggle with Labels" — 48×32 스위치 + 선택적 label(16px) + 선택적 subtext(14px) | 기존 Toggle 역할 유지: `button[role=switch]` + `aria-checked`. `description` prop 추가 | 확정 |
| 누를 수 있는 영역 | 전체 영역(label + switch) | 기존과 동일: label 클릭으로 토글 | 확정 |
| 클릭/선택 동작 | Figma에 명시 없음 | 기존과 동일: controlled/uncontrolled 토글 | 확정 |
| 키보드·포커스 범위 | Focus 변형: toggle 주위에 2px border(#222222), border-radius 28px, padding 2px → 유효 영역 56×40 | `:focus-visible`에서 2px border + 2px padding으로 focus ring 표시. 기존 outline 방식 → border 방식으로 변경 | 확정 |
| disabled 동작 | Figma에 Disabled 변형 없음 | 기존 `:disabled` 스타일 유지 | 확정 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Toggle/Toggle.tsx` (starter)
- 기존 props: `size` (sm/md), `checked`, `defaultChecked`, `onCheckedChange`, `label`, `children`, native button attrs
- 변경 이유:
  1. 트랙 색상이 Figma와 다름 (기존: `--color-primary` / `--color-border-strong` → Figma: `--color-text` / `--color-image-placeholder`)
  2. 엄지(thumb) 크기와 위치가 다름 (기존: 18×18 → Figma: 30×30 with 2px border)
  3. On 상태 체크마크 아이콘 없음
  4. Focus ring 방식이 다름 (기존: outline → Figma: 2px border)
  5. Subtext/description 지원 없음
- 변경할 파일:
  - `src/components/Toggle/Toggle.tsx` — `description` prop 추가, 체크마크 SVG 추가
  - `src/components/Toggle/Toggle.css` — Figma 디자인에 맞게 스타일 재작성
  - `src/components/Toggle/Toggle.stories.tsx` — Matrix story 갱신, description story 추가
- 영향받는 기존 사용처: 시각 변경 있음(트랙 색, thumb 크기). API는 호환 유지

## 4. Nested parts

- Figma "Toggle (218:1749)" 인스턴스는 이 부품 자신의 내부 레이어이며(같은 컴포넌트 세트의 변형 상태별 비주얼), 하위 부품이 아님
- 외부 kit 부품을 import하지 않음
- Nested parts 없음 — 확인 완료

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 218:1746 Default/Off/Medium/Subtext=off | read | 기본 상태 | 156×32, label + toggle | — | Off SVG | CSS 기본 | 확정 |
| 218:1747 Default/On/Medium/Subtext=off | read | 지속 상태(checked) | 156×32 | 트랙 #222222, thumb cx=32 | On SVG (checkmark) | `.ds-toggle--checked` | 확정 |
| 218:1745 Hover/Off/Medium/Subtext=off | read | :hover | 156×32 | 트랙 #717171 | Hover Off SVG | `:hover:not(:disabled)` | 확정 |
| 218:1744 Hover/On/Medium/Subtext=off | read | :hover + checked | 156×32 | 트랙 #222222 (변화 없음) | Hover On SVG | `.ds-toggle--checked:hover` | 확정 |
| 218:1748 Focus/Off/Medium/Subtext=off | read | :focus-visible | 160×36 | 2px border #222222, padding 2px, radius 28px | Off SVG | `:focus-visible` | 확정 |
| 218:1743 Focus/On/Medium/Subtext=off | read | :focus-visible + checked | 160×36 | 2px border #222222 | On SVG | `:focus-visible.ds-toggle--checked` | 확정 |
| 218:1851 Default/Off/Medium/Subtext=on | read | 기본 + subtext | 452×46 | gap 16px, text column (title + description), pt-2px | Off SVG | `.ds-toggle--with-description` | 확정 |
| 218:1850 Default/On/Medium/Subtext=on | read | checked + subtext | 452×46 | same layout | On SVG | `.ds-toggle--checked.ds-toggle--with-description` | 확정 |
| 218:1847 Hover/Off/Medium/Subtext=on | read | :hover + subtext | 452×46 | 트랙 #717171 | Hover Off SVG | `:hover` with description | 확정 |
| 218:1849 Hover/On/Medium/Subtext=on | read | :hover + checked + subtext | 452×46 | same | Hover On SVG | `:hover.ds-toggle--checked` with description | 확정 |
| 218:1848 Focus/Off/Medium/Subtext=on | read | :focus-visible + subtext | 456×46 | 2px border | Off SVG | `:focus-visible` with description | 확정 |
| 218:1846 Focus/On/Medium/Subtext=on | read | :focus-visible + checked + subtext | 456×46 | 2px border | On SVG | `:focus-visible.ds-toggle--checked` with description | 확정 |

- Focus 링이 감싸는 정확한 범위: toggle switch(48×32) 바깥 2px padding + 2px border → 56×40, border-radius 28px
- Figma에 실제로 없는 상태·조합: Disabled, Small size
- Size=Medium만 Figma에 있음. 기존 `sm` size는 유지(기존 사용처 보호)

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 트랙 off | #B0B0B0 / Neutral 06 | --color-neutral-06 | --color-image-placeholder | var(--color-image-placeholder) | 일치 | — |
| 트랙 on | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | 일치 | — |
| 트랙 hover off | #717171 / Neutral 07 | --color-neutral-07 | --color-text-secondary | var(--color-text-secondary) | 일치 | — |
| 트랙 hover on | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | 일치 | — |
| 엄지 fill | #FFFFFF / Shade 01 | --color-shade-01 | --color-bg | var(--color-bg) | 일치 | — |
| 엄지 border (off/hover off) | #B0B0B0 / Neutral 06 | --color-neutral-06 | --color-image-placeholder | var(--color-image-placeholder) | 일치 | — |
| 엄지 border (on/hover on) | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | 일치 | — |
| Focus border | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | 일치 | — |
| 체크마크 fill/stroke | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | 일치 | — |
| Label text | #222222 / Shade 02 | --color-shade-02 | --color-text | var(--color-text) | 일치 | — |
| Description text | #5E5E5E / Neutral 08 | --color-neutral-08 | --color-text-tertiary | var(--color-text-tertiary) | 일치 | — |

- 모든 색상이 Figma 변수 선언과 동일한 semantic token을 사용
- 기존 Toggle의 `--color-primary` / `--color-primary-hover` / `--color-border-strong` 사용이 모두 변경됨
- 새 token 생성 불필요

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgStateDefaultStatusOff | f1dfa4d8…svg | 48×32, rect fill=#B0B0B0 rx=16, circle cx=16 cy=16 r=15 fill=white stroke=#B0B0B0 2px | Default/Off, 모든 Subtext 변형 | On 상태 | 확인 |
| imgStateDefaultStatusOn | 11e69b8f…svg | 48×32, rect fill=#222222 rx=16, circle cx=32 cy=16 r=15 fill=white stroke=#222222 2px, checkmark path fill+stroke=#222222 | Default/On | Off 상태 | 확인 |
| imgStateHoverStatusOff | 4b21c83e…svg | 48×32, rect fill=#717171 rx=16, circle cx=16 cy=16 r=15 fill=white stroke=#717171 2px | Hover/Off | Default, On | 확인 |
| imgStateHoverStatusOn | d56dce2d…svg | 48×32, same as Default/On (hover on visually identical to default on) | Focus/On (Figma uses this asset) | — | 확인 |

- 체크마크 SVG path: `M30 18.78L27.22 16L26.2733 16.94L30 20.6667L38 12.6667L37.06 11.7267L30 18.78Z`, fill=#222222, stroke=#222222, stroke-width=0.5
- 체크마크는 thumb 안에 위치 (clip-path: 16×16 at translate(24,8))
- CSS 구현: thumb의 border 색상이 트랙 색상과 동일하므로 별도 border로 표현. 체크마크는 조건부 SVG로 추가

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| size | 기존 + Figma Size | `"sm" \| "md"`, default `"md"` | sm은 기존 유지, md는 Figma 48×32로 업데이트 | — | 확정 |
| checked | 기존 | `boolean \| undefined` | controlled mode | — | 확정 |
| defaultChecked | 기존 | `boolean`, default `false` | uncontrolled starting state | — | 확정 |
| onCheckedChange | 기존 | `(checked: boolean) => void` | 토글 시 호출 | — | 확정 |
| label | 기존 | `string \| undefined` | switch 옆 텍스트 (접근 가능한 이름) | — | 확정 |
| description | Figma Subtext=on | `string \| undefined` | label 아래 14px 보조 텍스트 | — | 확정 |
| children | 기존 | `ReactNode` | label 없을 때 fallback | — | 확정 |
| disabled | 기존 native | `boolean` | 비활성화, `not-allowed` cursor | Tab 통과, 클릭 차단 | 확정 |
| onClick | 기존 native | `MouseEvent => void` | 클릭 핸들러 | — | 확정 |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma에 Subtext=on 변형이 있음 (label 아래 14px 설명 텍스트). `description` prop으로 추가할지 | (a) 추가 — `description` prop을 넣고, 있으면 column 레이아웃으로 변경 / (b) 보류 — label만 지원, description은 나중에 | 추가 (chosen in chat) | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | Off: 트랙 #B0B0B0, thumb 좌측, 48×32 | Storybook iframe, computed style | 색상·크기 일치 |
| On 상태 | 트랙 #222222, thumb 우측, 체크마크 표시 | Storybook iframe | 체크마크 SVG 렌더 |
| Hover 상태 | Off→트랙 #717171, On→트랙 #222222 | Playwright hover | CSS :hover 적용 |
| Focus 상태 | 2px border #222222, radius 28px, padding 2px | Tab 키로 :focus-visible | border 렌더 확인 |
| Description | 14px #5E5E5E 텍스트, label 아래 8px 간격 | Storybook story | 레이아웃 일치 |
| 클릭 기능 | 토글 on/off, onCheckedChange 호출 | Storybook play with fn() | callback 호출 확인 |
| Tab / 키보드 | Tab으로 포커스 이동, Space로 토글 | Storybook play with keyboard | focus-visible + toggle |
| 공통 규칙 및 기존 사용처 | | `pnpm typecheck`, `pnpm ds:guard` | 통과 |

필수 명령: `pnpm ai:check Toggle`, `pnpm ai:verify Toggle`, `pnpm typecheck`, `pnpm ds:guard`

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
- 승인한 revision:
- 구현 전에 남은 조건: Q-01 (description prop 추가 여부)

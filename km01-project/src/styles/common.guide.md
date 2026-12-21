# common.css · 공통 디자인 명세 · WJ

**기능 구현 전 개발 가이드입니다.**

원본: [개발가이드](../../../docs/reference/01_%EA%B0%9C%EB%B0%9C%EA%B0%80%EC%9D%B4%EB%93%9C.html) · [와이어프레임](../../../docs/reference/03_%EC%99%80%EC%9D%B4%EC%96%B4%ED%94%84%EB%A0%88%EC%9E%84.html) · [전체 가이드 목록](../../../docs/README.md)

작업 파일: [common.css](common.css)

## 개발할 부분

common.css는 빈 파일입니다. 공통 토큰·리셋·버튼·초점 스타일만 여기서 관리하고 각 영역의 배치는 해당 컴포넌트 CSS에서 구현합니다.

## 디자인 토큰

| 토큰 | 기준값 |
| --- | --- |
| --color-lime / --color-lime-hover | #C9F03C / #B6DA2F |
| --color-canvas / --color-surface / --color-surface-strong | #F6F5EF / #EBEDE5 / #DEE3DA |
| --color-dark-surface / --color-ink | #20221E / #181B15 |
| --color-white / --color-muted / --color-muted-inverse | #FFFFFF / #545B50 / #C6CABD |
| --color-olive | #52622F |
| --color-border / --color-border-dark / --color-border-strong | #D4D7CB / #373D31 / #85897B |
| --글꼴 | Noto Sans KR 400·700, 시스템 한글 글꼴 대체 |
| --제목글꼴 | Barlow Condensed 800 Italic |
| --숫자글꼴 | Roboto Mono 500 |

기존 명세의 --강조·--바탕·--글자·--구분선 등 이름을 브랜드 토큰에 연결합니다. 본문 기준 15px/24px, 간격은 8·16·24·32px, 세부 조정은 4px 단위입니다. 기본 버튼 높이 40px, 주요 버튼 48px입니다.

## 폭과 반응형

- 홈: 좌우 약 4%. 목록: 폭 90%. 상세: min(92%, 1280px).
- 상품 목록: 넓은 화면 3열, 768px부터 2열, 768px 미만 1열을 기준으로 확인합니다.
- 원문 도식과 치수표가 다른 부분은 치수표와 실제 시안을 대조합니다. 고정 수치를 모든 화면 폭에 그대로 적용하지 않습니다.

## Figma 해석과 완료 기준

- box-sizing: border-box, Auto Layout gap·padding을 확인합니다.
- 테두리 포함 여부를 Figma에서 확인하고 padding을 환산합니다. 모든 테두리에서 무조건 1px을 빼지 않습니다.
- 텍스트 상자 높이는 여러 줄·폰트에 따라 달라지므로 line-height와 줄바꿈을 함께 확인합니다.
- [ ] 버튼 선택·비활성·키보드 초점 상태 표시
- [ ] 이미지 비율 유지, 긴 문구 잘림과 가로 넘침 확인
- [ ] 컴포넌트 CSS가 다른 영역의 전역 태그를 덮어쓰지 않음

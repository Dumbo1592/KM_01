# 변경 안내: README 정리와 D02 파일 구조 변경 (12/25)

작성: SH · 관련 PR: #32, #35 (둘 다 main에 병합됨)

작업 전에 `git pull origin main`을 한 번 해 주세요.

## 1. README와 안내 파일 정리 (PR #32)

가이드 HTML은 이제 쓰지 않아서 지웠습니다.

- 지운 파일
  - 컴포넌트·페이지 옆에 있던 `*.guide.html` 24개 (예: `ShoeFinder.guide.html`, `ItemInfo.guide.html`)
  - `GUIDE.html`, `km01-project/README.html`, `km01-project/SETUP.guide.html`
  - `docs/index.html`, `docs/README.md`
  - `docs/reference/` 안의 00·01·02·04 HTML (`03_와이어프레임.html`은 남김)
  - `test.md`, 빈 폴더 표시용 `.gitkeep` 2개
- README
  - 바깥 `README.md`: 프로젝트 소개, `km01-project/README.md` 링크, 와이어프레임 링크만 남김
  - `km01-project/README.md`: 가이드 안내와 "빈 파일 상태" 설명을 빼고, 담당표를 4인 기준으로 바꿈 (MJ 줄 삭제, WJ 줄에 H02·L01·L02 추가)
  - 협업 규칙 제목을 "5인 팀"에서 "4인 팀"으로 바꿈 (PR #35)

## 2. D02 상품 옵션 → ItemInfo에 합쳐짐 (PR #35)

JS(제성님)가 D01 `ItemInfo.jsx`를 만들면서 D02에서 하기로 한 옵션 기능까지 함께 만들었습니다. 같은 기능이 두 곳에 생기지 않도록 비어 있던 D02 파일을 지웠습니다.

| 기능 | 지금 위치 |
| --- | --- |
| 선택한 사이즈·발 너비·담기 시도 상태 | `ItemInfo.jsx` 13~17줄 |
| 발 너비 버튼 (일반 / 넓게) | `ItemInfo.jsx` 51~68줄 |
| 사이즈 버튼 | `ItemInfo.jsx` 70~87줄 |
| "사이즈를 선택해주세요" 안내 + 장바구니에 담기 버튼 | `ItemInfo.jsx` 88~95줄 |

- 지운 파일: `src/components/detail/ItemOption.jsx`, `ItemOption.css`
- `src/pages/DetailPage.jsx`: `import ItemOption …` 줄과 `<ItemOption 상품정보={상품정보} />` 줄 삭제
- 그래서 상세 페이지 순서는 **ItemInfo → Delivery → (Review / ItemDetail)** 입니다. 화면에 보이던 빈 "D02 상품 옵션" 상자도 사라졌습니다.

바뀐 detail 폴더 구조:

```
detail/ → ItemInfo · ItemDetail · Review · Delivery
```

## 3. 역할별 진행도 (12/25 main 기준)

main(86c1b72)의 코드를 읽고 어림잡은 값입니다. 화면을 직접 눌러 본 결과는 아닙니다. 퍼센트는 맡은 기능마다 진행률을 매기고 평균을 낸 값입니다.

| 담당 | 진행도 | 다 된 것 | 남은 것 |
| --- | --- | --- | --- |
| PSY | 약 30% | 메인 배너 (주간·야간 전환) | 상단 메뉴, 하단 안내, 입문 가이드 창, 상세 바로가기 탭 |
| SH | 100% | 러닝화 찾기 (슈파인더), 상품 옵션 정리 | 없음 (GitHub·PR·README 관리는 계속) |
| JS | 약 45% | 추천 러닝화 3개와 일치 수, 상품 정보 화면과 옵션 | 추천 카드 상세 링크, 전체 비교, 상품 정보 연결 오류, 리뷰 요약·사용 팁 |
| WJ | 약 80% | 입문 장비, 목록 필터, 상품 목록, 상품 카드, 페이지 연결, 장바구니 | 시간대별 추천 상품, 상세 정보 표, 배포 |

### 남은 것 자세히

**PSY**
- 상단 메뉴 (50%): 홈·러닝화 찾기·러닝 용품·입문 가이드 버튼을 눌러도 이동하지 않음, 검색 버튼이 비어 있음. 장바구니 버튼은 연결돼 있음
- 하단 안내 (0%): 아직 "작업칸" 표시만 있음
- 입문 가이드 창 (0%): 창 열기와 닫기
- 상세 바로가기 탭 (0%): 상세 페이지 안의 상품 정보·리뷰·배송 위치로 이동하는 탭 (배송 안내 내용은 상세 정보 쪽으로 옮겨짐)

**JS**
- 추천 러닝화 결과 (70%): 카드를 눌러 상세 페이지로 가는 링크, 3개 ↔ 전체 비교 보기가 없음
- 상품 정보 (80%): `ItemInfo.jsx` 12줄이 `items.find((item) => item.id === 0)`라서 어떤 상품을 눌러도 0번 상품이 나옴. 부모가 넘기는 `상품정보`를 쓰도록 바꿔야 함
- 리뷰 요약·사용 팁 (0%): 러닝화는 리뷰 요약, 의류·액세서리는 사용 팁

**WJ**
- 시간대별 추천 상품 (0%): 홈의 주간·야간 추천 상품 줄. 아직 "작업칸" 표시만 있음
- 상세 정보 표 (70%): 브랜드·제품명·분류·발 너비 값 칸이 비어 있음. 배송 안내와 함께 쓰기 카드는 완료
- 배포: 아직

## 4. 계획에 없던 컴포넌트 (README 폴더 구조에 추가함)

처음 계획(12/21 폴더 구조와 명세)에는 없었는데, 작업하면서 새로 생긴 컴포넌트가 세 개 있습니다. README 폴더 구조에는 그동안 빠져 있어서 이번에 넣었습니다.

| 파일 | 생긴 날 | 하는 일 | 쓰는 곳 |
| --- | --- | --- | --- |
| `common/ItemCardWide.jsx` | 12/22 | 가로형 상품 카드 | 아직 연결 전 (사용 예정) |
| `common/CartPanel.jsx` | 12/23 | 장바구니 패널 (담은 목록, 수량 바꾸기, 지우기) | `App.jsx`, 헤더 장바구니 버튼으로 열림 |
| `home/ShoeResultCard.jsx` | 12/23 | 추천 러닝화 카드 한 장 | `ShoeResult.jsx` |

바뀐 README 폴더 구조:

```
common/ → Header · Footer · ItemCard · ItemCardWide · CartPanel · RunGuide
home/ → MainBanner · DayNightList · ShoeFinder · ShoeResult · ShoeResultCard · StarterGear
```

## 5. 같이 정할 것


- `ItemDetail.jsx` 102줄의 "옵션으로 돌아가기 ↑" 버튼은 지금 `href="#"`라서 맨 위로 갑니다. 옵션은 이제 ItemInfo 안에 있으니, ItemInfo의 옵션 칸에 id(예: `id="option"`)를 붙이고 버튼을 `href="#option"`으로 바꿀지 정해야 합니다.
- 팀 작업 기록 표와 담당표의 D02 칸은 "ItemInfo에 합쳐짐"으로 적어 주세요.

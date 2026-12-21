# km:01 | 첫 러닝을 준비하는 쇼핑몰

러닝을 처음 시작하는 사람이 주간·야간 장비를 살펴보고 노면, 쿠션, 발너비, 뒤꿈치 선호를 기준으로 러닝화를 비교하는 수업용 프로젝트. 실제 결제와 회원 정보 저장은 범위 밖이다.

- 배포 주소 · 첫 배포 후 입력
- GitHub · 저장소 주소 입력
- 디자인 · [Figma](https://www.figma.com/design/x9M5uzwelWk9W4jXCqllwz/%EC%A0%9C%EB%AA%A9-%EC%97%86%EC%9D%8C?node-id=0-1&t=WC8tej1gvPsNIhsB-1)
- 상태 · 통합 개발 환경. 상품 23개 데이터와 이미지 포함 (14~22번 사진은 임시), 각 영역 화면은 담당자가 구현

## 저장소 구조

저장소 최상위는 `km01` 폴더다. 문서 4개와 이 앱 폴더가 함께 올라간다. 앱은 이 폴더(`km01-project`)에서 실행한다.

```text
km01/
├ 00_초반세팅.html     처음 열 문서 · 설치와 담당표
├ 01_개발가이드.html   영역별 명세 · 데이터 · 공통 디자인
├ 02_학습자료.html     작업 번호별 구현 순서와 코드 예시
├ 03_와이어프레임.html 홈 · 목록 · 상세 화면 설계
└ km01-project/        React 앱 (이 폴더)
```

## 설치와 실행

Node.js 26.15.0(팀 PC 설치 버전) 기준. 프로젝트 지원 범위는 20.19 이상 20.x 또는 22.12 이상이다. npm을 사용하는 Vite + React + React Router 환경이며 별도 API 서버나 .env 파일은 필요 없다.

```sh
git clone <저장소주소>
cd <저장소폴더>/km01-project
```

```sh
node -v
npm -v
npm run check
npm install
npm run dev
```

터미널에 표시된 Local 주소를 연다. 원본 HTML을 더블클릭하면 React 앱이 실행되지 않는다. 첫 설치 담당자가 package-lock.json을 생성해 빌드 확인 후 저장소에 올린다. 이후 같은 잠금 파일로 재설치할 때는 npm ci 사용. npm run check는 의존성 설치 전에도 실행 가능하다.

```sh
npm run check
npm run build
npm run preview
```

Vercel의 Root Directory는 `km01-project`(package.json이 있는 폴더). 빌드 명령은 npm run build, 출력은 dist. vercel.json은 상세 주소를 직접 열 때 index.html로 연결한다.

## 담당

홈 화면 영역(H01~H05)을 기준으로 나누고, 홈 영역과 연관된 목록·상세·공통 영역을 함께 맡는다. 개별 업무는 개발과 별도로 진행한다.

| 담당 | 홈 영역 | 연관 개발 영역 | 개별 업무 |
|---|---|---|---|
| PSY | H01 메인 배너 | C01 상단 메뉴 · C02 하단 안내 · C04 입문 가이드 · D05 바로가기 탭과 배송 | 발표 |
| MJ | H02 시간대별 추천 | L01 상품 필터 · L02 상품 목록(ListPage) · D03 상품 정보와 함께 쓰기 | 발표자료 |
| SH | H03 러닝화 찾기 | D02 상품 옵션 | GitHub (저장소 · 브랜치 · PR 병합 · README 정리) |
| JS | H04 추천 결과와 비교 | D01 상품 정보(DetailPage) · D04 AI 리뷰 요약 · 사용 팁(선택) | 에셋 제작 (들어가는 이미지) |
| WJ | H05 입문 장비 슬라이드 | C03 상품 카드 | 통합환경 (main · App · HomePage 상태 연결 · common.css · items.js · 이미지 경로 · 배포) |

- 각 JSX와 CSS 첫 줄에 영역 번호와 담당자를 적어 두었다. 자기 영역의 JSX·CSS 한 쌍만 수정한다.
- 공통 파일(`main.jsx`, `App.jsx`, `pages/HomePage.jsx`, `styles/common.css`, `data/items.js`)은 WJ가 반영한다. 변경이 필요하면 이유와 대상을 공유한다.
- HomePage의 `선택시간대`는 H01(PSY), `선택조건`은 H03(SH)이 넘기는 값과 맞춘다.
- 영역별 세부 구현 방식은 각자 정하고 코드 리뷰나 필요한 시점에 공유한다.
- 폰트 · 피그마 기준 Google Fonts(OFL)를 `index.html`에서 불러온다. `--글꼴` Noto Sans KR · `--제목글꼴` Barlow Condensed 800 Italic · `--숫자글꼴` Roboto Mono 500.

## 컴포넌트 구조

```text
src/main.jsx (BrowserRouter, styles/common.css)
└─ App.jsx
   ├─ Header (C01)
   ├─ Routes
   │  ├─ / → pages/HomePage.jsx
   │  │  ├─ MainBanner (H01)
   │  │  ├─ DayNightList (H02) → ItemCard (C03)
   │  │  ├─ ShoeFinder (H03)
   │  │  ├─ ShoeResult (H04)
   │  │  └─ StarterGear (H05) → ItemCard (C03)
   │  ├─ /items → pages/ListPage.jsx
   │  │  ├─ ItemFilter (L01)
   │  │  └─ ItemList (L02) → ItemCard (C03)
   │  └─ /items/:id → pages/DetailPage.jsx
   │     ├─ ItemInfo (D01)
   │     ├─ ItemOption (D02)
   │     ├─ ItemDetail (D03)
   │     ├─ Review (D04, 선택)
   │     └─ Delivery (D05)
   ├─ Footer (C02)
   └─ RunGuide (C04, 열릴 때만)
```

## 디자인 적용 기준

- 브랜드 컬러는 `src/styles/common.css`의 `--color-*` 변수. 컴포넌트에서는 기존 이름(`--강조`, `--글자`, `--바탕` 등)을 그대로 쓰며 브랜드 컬러에 연결돼 있다.
- 피그마 수치는 `box-sizing: border-box` 기준으로 읽는다. 피그마 W/H는 padding 포함 크기, Auto Layout의 padding은 CSS padding, 간격(gap)은 flex·grid의 gap이다. 피그마에는 margin이 없으므로 요소 사이 거리는 부모의 gap으로 처리한다.
- 텍스트 상자의 높이는 행간(line-height)이다. CSS에서 line-height를 같게 주면 높이도 같다.
- 다른 점은 외곽선 하나다. 피그마 기본값은 외곽선을 레이아웃 계산에서 빼므로, **테두리가 있는 박스만 padding에서 테두리 두께를 빼서 적용한다.** 예) 피그마 padding 16 + 외곽선 1px → `padding: 15px; border: 1px solid`. 피그마에서 Auto Layout 고급 설정의 "외곽선을 레이아웃에 포함"을 켜면 CSS와 같아진다.
- 외곽선 위치가 바깥쪽이나 중앙이면 크기 밖으로 나가므로 CSS의 outline이나 box-shadow에 가깝다.

## 이미지

| 폴더 | 내용 |
|---|---|
| `public/images/item/` | 상품 0~13번 사진 · 주소 `/images/item/번호.webp` |
| `public/images/banner/` | 주간·야간 배너 `day.webp`, `night.webp` |
| `public/images/finder/` | Shoe Finder 그림 8장 (standard · cushion · both · wide · trail · support · road · regular) |
| `public/images/logo/` | 로고 `km01-day`, `km01-night` (svg · png) |
| `public/images/icon/` | 아이콘 svg 5개 |
| `public/images/shoes/` | 교체 예정 신발 6종 (road-balance · road-max · road-plush · road-support · trail-grip · trail-plush) |

- 이미지 주소는 고정한다. 사진을 바꿀 때는 같은 경로에 같은 파일명으로 덮어쓴다.
- 0~5번 신발 사진은 교체 예정이다.

## 상품 한 건 추가하기

1. public/images/item 폴더에 번호.webp를 추가한다.
2. src/data/items.js에서 주석을 보고 객체 한 건을 작성하고 새 숫자 id, name, category, imageUrl, description, price를 바꾼다. 가격에는 원이나 쉼표를 넣지 않는다. 이미지 주소는 /images/item/번호.webp 형태다.
3. 시간대는 주간·야간 배열, 사이즈는 문자열 배열이다. 단일 옵션은 빈 배열을 둔다. 추천순서와 입문순서는 시간대별 일련번호로 관리한다. 노출하지 않으면 빈 객체를 둔다. 함께쓰기는 자기 자신을 제외한 기존 번호 배열이다.
4. 러닝화는 노면·쿠션·발너비 배열·뒤꿈치·평점·리뷰수를 함께 관리한다. 발너비만 배열이며 나머지 세 조건은 문자열이다. 모름은 선택조건에서 빈 문자열로 처리한다.
5. npm run check 후 목록, 상세 주소와 비교 링크를 확인한다. 모든 가격·평점·후기·추천 분류는 시연용 예시다.

## 개발 규칙

- src/components 안의 common, home, list, detail 중 담당 영역 JSX와 CSS 한 쌍을 변경한다. JSX 상단의 작업 번호를 개발가이드에서 찾는다.
- 공통 데이터와 페이지가 전달하는 props를 변경할 때는 연결된 파일 담당자에게 먼저 공유한다. main에서 feature/영역명 브랜치를 만들고 검사 결과와 화면을 붙여 PR을 올린다.
- 상태와 함수에는 이름만 있고 값은 undefined다. 부모에서 값을 채운 뒤 자식에서 사용한다. items에 상품이 있어도 map과 find를 직접 구현하기 전에는 화면이 그대로다.
- 공통 메뉴와 가이드 창이 연결되면 App.jsx의 임시 이동 메뉴와 /guide 경로를 제거한다. 각 파일의 작업칸 표시를 실제 마크업으로 교체한다.
- 제출 전에는 npm run check -- --final로 상품 6개 이상인지 확인한다. 이 검사는 화면이나 이벤트 구현 여부를 판단하지 않는다.

## 검수와 제출

- [ ] 홈에서 Night 선택 시 시간대 추천과 입문 장비가 함께 바뀌고 신발 조건이 유지된다
- [ ] /items와 /items?time=night&category=wear, /items?category=wear&road=trail에서 전체·교집합·빈 결과를 확인한다
- [ ] /items/0과 /items/1이 열리고 /items/999와 /items/abc는 목록 복귀 링크를 제공한다
- [ ] 배포한 /items/1에서 새로고침하고 공개 접근을 확인한다
- [ ] 시안용 문구와 미구현 버튼을 정리하고 작업 표시를 모두 제거한다
- [ ] 아래 세 칸에 직접 구현한 완성 화면을 넣고 공개 링크 및 팀 역할을 갱신한다

| 홈 | 상품 목록 | 상품 상세 |
|---|---|---|
| 캡처 예정 | 캡처 예정 | 캡처 예정 |

완성 후 docs/home.png, docs/list.png, docs/detail.png를 저장하고 위 표에 각각 `![홈](docs/home.png)` 형식의 마크다운 이미지를 넣는다.

# KM:01 — 러닝 스토어 프로젝트 설계

첫 러닝을 시작하는 고객이 러닝화와 용품을 탐색하는 React 프론트엔드 프로젝트입니다.

## 현재 상태

**폴더 구조·빈 페이지 파일·React/Vite 기본 설정과 설계 문서만 준비한 상태입니다.**

- `Home.jsx`, `ProductList.jsx`, `ProductDetail.jsx`는 빈 파일입니다.
- `App.jsx`는 `null`을 반환하며 개발 서버를 열어도 빈 화면이 나옵니다.
- `products.json`은 빈 배열(`[]`)입니다.
- 화면, 공통 컴포넌트, 라우팅, 상품 데이터, 검색·필터·정렬·추천·장바구니 기능은 구현하지 않았습니다.
- 아래 기능 설명과 데이터 구조는 앞으로 개발할 때 참고할 **설계**입니다.

## 프로젝트 범위

초기 계획은 러닝화 6개와 기타 용품 8개로 총 14개였으며, 최신 참고 자료 `km01.zip`에는 상품 23개(러닝화 9개·의류 6개·액세서리 8개)가 들어 있습니다. 데이터 통합 시 최신 자료를 기준으로 최종 상품 구성을 맞춥니다. 현재 저장소에 상품 데이터와 이미지를 반영한 상태는 아닙니다.
로그인 및 회원가입, 서버, API, 주문, 결제 기능은 프로젝트 범위상 사용하지 않기로 결정했습니다.

## 화면 구성 계획

| 영역 | 구성 |
| --- | --- |
| 홈 | DAY RUN / NIGHT RUN 전환, 시간대별 추천, Starter Gear |
| Shoe Finder | 발 앞쪽 너비·지지감·쿠션감·달리는 길 선택, 추천 러닝화 비교 |
| 상품 목록 | 전체·러닝화·의류·액세서리, 시간대/지형 필터, 가격 정렬 |
| 상품 상세 | 상품 설명, 사이즈·너비 선택, 조건 비교, 신발 구조 안내, 관련 상품 |
| 공통 기능 | 헤더·푸터·상품 카드·입문 가이드 |
| 선택 기능 | 검색 동작, 장바구니 수량 조절·합계 — 기본 화면과 추천 기능 완료 후 검토 |

### 슈파인더 구성 및 추천 규칙

슈파인더는 총 4개의 질문과 질문별 2개의 선택 항목으로, 총 8개의 선택 항목으로 구성합니다.
각 구성에 맞춰 슈파인더 화면을 구성하고, 총 12개의 이미지를 제작하여 표현합니다.

- 탑뷰: 2개
- 바텀뷰: 2개
- 사이드하이뷰: 8개

추천 규칙은 향후 별도 파일로 분리해, 홈과 상품 목록, 상품 상세 페이지에서도 필요한 결과를 사용할 수 있도록 구성합니다.

- 추천 대상은 러닝화이며 개수를 6개로 고정하지 않습니다.
- 선택한 네 조건의 일치 수 내림차순 → 평점 내림차순 → 상품 ID 오름차순으로 정렬합니다.
- 미선택·모름은 점수에서 제외하고, 기본 3개와 전체 비교를 전환합니다.
- 시간대 변경 시 질문 선택값은 유지합니다. 마지막으로 누른 질문은 설명 표시에만 사용합니다.
- 참고 ZIP의 Finder 이미지는 8장입니다. 기존 12장 제작 계획과 다르므로 최종 이미지 대응표를 합의한 뒤 연결합니다.

## 프로젝트 구조

```text
KM01/
├── public/
│   └── images/
├── src/
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductList.jsx
│   │   └── ProductDetail.jsx
│   ├── components/
│   ├── styles/
│   ├── data/
│   │   └── products.json
│   ├── main.jsx
│   └── App.jsx
├── README.md
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

빈 디렉토리의 `.gitkeep`은 Git에 폴더 구조를 보관하기 위한 파일입니다.

## 파일과 폴더의 역할

| 경로 | 개발 시 맡을 역할 |
| --- | --- |
| `public/images/` | 상품 사진, 홈 배경, 신발 구조 설명 이미지 |
| `src/pages/Home.jsx` | 주간·야간 홈, 추천 용품, Shoe Finder 영역 |
| `src/pages/ProductList.jsx` | 상품 목록과 검색·카테고리·정렬 상태 |
| `src/pages/ProductDetail.jsx` | 선택한 상품의 정보·옵션·관련 상품 |
| `src/components/` | Header, Footer, ProductCard 등 공통 UI |
| `src/styles/` | 공통 스타일과 페이지별 CSS |
| `src/data/products.json` | 화면에서 공유할 상품 데이터 |
| `src/main.jsx` | React를 HTML의 root에 연결하는 시작점 |
| `src/App.jsx` | 추후 공통 레이아웃과 페이지 연결 |
| `index.html` | root 요소와 JavaScript 진입점 |
| `vite.config.js` | Vite와 React 플러그인 설정 |

## 개발 시 연결할 구조

```text
index.html
└── main.jsx
    └── App.jsx
        ├── 공통 Header
        ├── 페이지 영역
        │   ├── Home
        │   ├── ProductList
        │   └── ProductDetail
        └── 공통 Footer

pages → components
pages → data/products.json
pages / components → styles
```

현재 연결된 것은 `index.html → main.jsx → App.jsx`뿐입니다.
목표 라우팅은 React Router의 BrowserRouter로 구성합니다. 현재 패키지에는 라우터가 없으며 아래 구조는 설계만 기록한 것입니다.

## 목표 프로젝트 아키텍처 — 구현 전

다음 구조의 컴포넌트 JSX·CSS, 유틸리티 JS, 공통 CSS는 실제 빈 파일로 준비했습니다. 새 파일은 모두 0바이트이며 import·export·화면·스타일·함수는 구현하지 않았습니다. 기존 페이지 이름을 유지하고 참고 ZIP의 영역 번호를 연결하는 설계입니다.

이미지 폴더는 `public/images/` 아래 `item`, `banner`, `finder`, `logo`, `icon`, `shoes`로 나누고 `.gitkeep`만 두었습니다. 실제 이미지는 아직 추가하지 않았습니다.

```text
src/
├── main.jsx                    React 진입점·BrowserRouter 연결
├── App.jsx                     공통 레이아웃·입문 가이드 열림 상태
├── pages/
│   ├── Home.jsx                시간대·질문 상태와 홈 영역 연결
│   ├── ProductList.jsx         URL 조건·필터·정렬·목록 반복
│   └── ProductDetail.jsx       URL 상품 ID 조회·없는 상품 처리
├── components/
│   ├── common/                 Header·Footer·ProductCard·RunGuide
│   ├── home/                   MainBanner·DayNightList·ShoeFinder
│   │                           ShoeResult·StarterGear
│   ├── list/                   ItemFilter·ItemList
│   └── detail/                 ItemInfo·ItemOption·DetailTabs
│                               ItemDetail·Review·Delivery·RelatedProducts
├── data/products.json          공통 상품 데이터
├── utils/
│   ├── recommendShoes.js       질문별 일치 점수와 추천 정렬
│   └── filterProducts.js       분류·시간대·노면 필터와 가격 정렬
└── styles/common.css           색상·글꼴·간격·공통 버튼
```

컴포넌트별 CSS는 해당 JSX 옆에 배치합니다. 참고 ZIP의 `ItemCard`는 기존 설계의 `ProductCard`로 이름을 통일하는 안입니다. 데이터·추천·필터 계산을 UI와 분리하고, 자식은 props로 받은 데이터와 변경 함수를 사용합니다.

### 화면 연결

```text
App
├── Header [C01]
├── Routes
│   ├── / → Home
│   │   ├── MainBanner [H01]
│   │   ├── DayNightList [H02] → ProductCard [C03]
│   │   ├── ShoeFinder [H03]
│   │   ├── ShoeResult [H04]
│   │   └── StarterGear [H05] → ProductCard [C03]
│   ├── /items → ProductList
│   │   ├── ItemFilter [L01]
│   │   └── ItemList [L02] → ProductCard [C03]
│   ├── /items/:id → ProductDetail
│   │   ├── ItemInfo [D01]·ItemOption [D02]
│   │   ├── DetailTabs [D05]
│   │   ├── Review [D04]·ItemDetail [D03] — 분류별 순서
│   │   ├── Delivery [D05]
│   │   └── RelatedProducts [D03] → ProductCard [C03]
│   └── * → 없는 페이지 안내·홈 링크
├── Footer [C02]
└── RunGuide [C04] — 열릴 때만 표시
```

입문 가이드는 헤더·푸터에서 같은 창을 엽니다. 상세는 러닝화의 경우 리뷰 → 상품 정보 → 배송, 의류·액세서리는 상품 정보 → 사용 팁 → 배송 순서를 사용합니다. 탭과 배송, 상품 정보와 관련 상품은 배치 위치가 달라 역할을 나눕니다.

### 상태와 데이터 흐름

| 상태·데이터 | 관리 위치 | 연결 대상 |
| --- | --- | --- |
| 주간·야간 | Home | 배너·시간대 추천·입문 장비가 같은 값을 사용 |
| 질문 4개 선택값 | Home | Finder에서 갱신 요청, Result에서 전체 조건으로 계산 |
| 마지막 질문·설명 | ShoeFinder | 설명용 로컬 상태, 추천 점수와 분리 |
| 분류·시간대·노면·정렬 | 목록 URL | 필터 UI와 결과를 URL에서 함께 계산 |
| 상품 ID | 상세 URL | 숫자 유효성 확인 후 ID로 조회 |
| 너비·사이즈 | ItemOption | 상품 ID가 바뀌면 선택 초기화 |
| 가이드 열림·초점 | App | 헤더·푸터 공통 제어, 닫으면 열었던 버튼으로 초점 복귀 |
| 슬라이드 위치 | StarterGear | 시간대 변경 시 첫 위치로 복원 |

공유 상태는 공통 부모 한 곳에서 관리하며, 추천 목록·필터 결과는 원본 데이터와 선택값으로 계산합니다. 상품 데이터는 pages → components 방향으로 전달하고 자식의 사용자 입력은 콜백으로 부모에 전달합니다.

### URL과 예외 처리

| 주소·상황 | 목표 동작 |
| --- | --- |
| `/`·`/#studio` | 홈·러닝화 질문 영역 이동 |
| `/items?time=night&category=wear` | 야간 의류 교집합 필터 |
| `/items/0` | ID 0도 정상 상품으로 조회 |
| `/items/999`·`/items/abc` | 없는 상품 안내와 목록 복귀 링크 |
| 필터 결과 0건 | 빈 결과 안내와 전체 보기·초기화 |
| 목록 뒤로 가기·새로고침 | URL 기준으로 선택과 결과 복원 |
| 배포된 상세 주소 직접 접속 | SPA rewrite 설정 후 상세 화면 유지 |

### 5인 담당과 통합 경계

참고 패키지의 담당 배정을 기준으로 합니다.

| 담당 | 홈 영역 | 연관 영역·공통 업무 |
| --- | --- | --- |
| PSY | H01 배너 | C01 헤더·C02 푸터·C04 가이드·D05 탭과 배송, 발표 |
| MJ | H02 시간대 추천 | L01 필터·L02 목록·D03 상품 정보와 관련 상품, 발표 자료 |
| SH | H03 Shoe Finder | D02 옵션, GitHub·PR·README |
| JS | H04 추천 결과 | D01 상세 조회·정보·D04 리뷰와 사용 팁, 에셋 |
| WJ | H05 입문 장비 | C03 상품 카드·App·Home 상태·공통 CSS·데이터·배포 |

공통 파일 담당자는 변경을 통합합니다. 팀원은 props 이름·상품 필드·URL 값·이미지 경로를 먼저 합의하고, 다른 영역에 영향을 주는 변경은 담당자와 공유합니다.

### 구현 순서 계획

1. props·상품 데이터·이미지 대응표 합의
2. 공통 데이터와 상품 카드 연결
3. 라우터·헤더·푸터·목록·상세 조회 연결
4. Home 상태·Finder·추천 함수·시간대 영역 연결
5. 옵션·가이드·슬라이드·반응형 화면과 예외 처리
6. 선택 기능·배포 검증·임시 안내 제거

### 상품 데이터 설계안

| 필드 | 의미 |
| --- | --- |
| `id` | 상품 고유 ID |
| `name`, `brand` | 이름과 브랜드 |
| `category` | shoes / apparel / accessories |
| `price` | 원 단위 정수 가격 |
| `description`, `info` | 요약과 상세 설명 |
| `image` | 상품 이미지 경로 |
| `availableTimes` | 주간·야간 필터에 포함될 시간대 |
| `featuredTimes` | 홈 추천에 노출할 시간대 |
| `fit` | 너비·지지감·쿠션감·지형 사양, 일반 용품은 null |
| `featuredOrder`, `starterOrder` | 시간대별 추천·입문 장비 표시 순번 |
| `sizes` | 문자열 배열, 단일 옵션이면 빈 배열 |
| `rating`, `reviewCount`, `review` | 평점·리뷰 수·시연용 요약과 장단점 |
| `features`, `usageTip` | 일반 용품 특징·사용 팁 |
| `relatedIds` | 함께 쓰기 상품 ID 배열 |
| `shippingInfo` | 배송·반품 안내 |

상품 정보는 여러 페이지에 중복 작성하지 않고 `products.json`에서 공유합니다.
참고 ZIP은 한글 필드와 `imageUrl` 등을 사용하므로 기존 영문 설계로 가져올 때 변환 규격을 맞춥니다. `availableTimes`는 day/night, `category`는 shoes/apparel/accessories로 통일하는 안입니다. `featuredTimes`와 표시 순번이 어긋나지 않도록 노출 여부는 순번에서 파생하는 방식으로 정리합니다. 장바구니 데이터 구조는 선택 기능 도입 시 정합니다.

## 5인 팀 Git 협업 규칙

모든 Git 작업은 기본적으로 자신의 담당 브랜치에서 진행합니다. **main 직접 Push는 금지하며 PR → 코드 리뷰 → main 병합 순서를 따릅니다.**

| 명령어 | 역할 | 실행 시점 |
| --- | --- | --- |
| `git add .` | 변경 파일을 커밋 대상으로 등록 | 작업 내용을 저장할 때 |
| `git commit` | 변경 내용을 로컬에 기록 | 기능 단위 작업이 끝났을 때 |
| `git push` | 커밋을 GitHub에 업로드 | 작업 공유·PR 생성 전 |
| `git fetch` | 원격 정보를 가져옴, 작업 파일에 자동 통합하지 않음 | 동기화할 때 |
| `git merge` | 다른 브랜치를 현재 브랜치에 병합 | 최신 코드를 반영할 때 |
| `git pull` | 최신 변경 가져오기와 통합 | 작업 시작 전·PR 전·공통 코드 변경 시 |
| PR | main 병합 요청 | 기능 구현·테스트 완료 후 |

### 매일 작업 순서

아래 명령은 저장소 루트 기준입니다. `담당브랜치`는 자신의 실제 브랜치 이름으로 바꿉니다.

```bash
# 1. 담당 브랜치 확인·이동 → 최신 main 반영
git status
git switch 담당브랜치
git pull --no-rebase origin main

# 2. 담당 영역 개발 후 의미 있는 단위로 저장
git diff
git add .
git diff --cached
git commit -m "feat: 상품 목록 구현"
git push

# 3. 기능 완료·PR 전 최신 main 반영
git pull --no-rebase origin main
# 충돌 해결 후 빌드·화면 확인
npm --prefix KM01 run build
git push
```

- Pull은 **현재 담당 브랜치에 origin/main을 병합**합니다. main으로 이동하는 명령이 아닙니다.
- 새 담당 브랜치는 `git switch -c 브랜치명`, 최초 업로드는 `git push -u origin 브랜치명`을 사용합니다. 기존 팀 브랜치가 있으면 새로 만들지 않고 이동합니다.
- `git fetch origin` + `git merge origin/main`은 위 Pull 절차로 대체할 수 있습니다.
- Pull 전 미커밋 변경을 확인하고 커밋하거나 임시 보관합니다. 기존 변경을 덮어쓰거나 공유 브랜치에 강제 Push하지 않습니다.
- `git add .` 전 관련 없는 파일·비밀 정보·빌드 산출물이 없는지 확인합니다.
- 충돌 시 `git status` → 담당자와 내용 확인 → 충돌 표시 해결 → `git add 파일경로` → `git commit` → 빌드·화면 확인 → `git push` 순서로 진행합니다.
- 의존성 변경이 있으면 앱 폴더에서 `npm ci`로 설치한 뒤 검증합니다.
- GitHub PR은 base `main`, compare `담당브랜치`로 열고 변경 이유·영향 영역·검증 결과·화면을 적습니다. 팀원 리뷰와 수정 요청 해결 후 병합합니다.
- 문서 변경은 경로·명령·실제 구현 상태와의 일치를 확인합니다. UI 변경은 빌드와 실제 화면·이벤트를 함께 확인합니다.
- 현재 등록된 npm 스크립트는 dev·build·preview입니다. 아직 없는 check·lint·test를 실행했다고 기록하지 않습니다.
- main 직접 Push 금지와 승인 요건을 GitHub에서 강제하려면 관리자가 Ruleset 또는 브랜치 보호를 별도 설정해야 합니다.

## 기본 환경 실행

Node.js 22.12 이상과 npm을 사용합니다.

```powershell
cd KM01
npm ci
npm run dev
```

터미널에 표시되는 주소로 접속합니다.
**현재는 UI가 없는 빈 화면이 정상입니다.**

```powershell
npm run build
npm run preview
```

`node_modules/`, `dist/`, 환경 변수 파일은 Git에서 제외합니다.
`package-lock.json`은 설치 버전을 재현하기 위해 함께 관리합니다.

## 개발할 때 주의할 점

- 컴포넌트 파일과 함수 이름은 대문자로 시작합니다.
- 같은 폴더의 파일은 `./파일명.jsx`, 상위 폴더는 `../`로 import합니다.
- 경로의 대소문자를 실제 파일 이름과 맞춥니다.
- 실제 이미지는 사용 권한을 확인한 뒤 추가합니다.
- 설계 내용과 현재 구현 상태를 구분해서 관리합니다.

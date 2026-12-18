# KM:01 — 러닝 스토어 프로젝트 설계

[PaceForm 참고 사이트](https://paceform-run.glassy-auk-7507.chatgpt.site/)를 분석해 정리한 React 프로젝트 아키텍처입니다.
참고 사이트에 표시된 브랜드는 **KM:01**입니다.

## 현재 상태

**폴더 구조·빈 페이지 파일·React/Vite 기본 설정과 설계 문서만 준비한 상태입니다.**

- `Home.jsx`, `ProductList.jsx`, `ProductDetail.jsx`는 빈 파일입니다.
- `App.jsx`는 `null`을 반환하며 개발 서버를 열어도 빈 화면이 나옵니다.
- `products.json`은 빈 배열(`[]`)입니다.
- 화면, 공통 컴포넌트, 라우팅, 상품 데이터, 검색·필터·정렬·추천·장바구니 기능은 구현하지 않았습니다.
- 아래 기능 설명과 데이터 구조는 앞으로 개발할 때 참고할 **설계**입니다.

## 참고 사이트 분석

분석일: 2026-12-18.
공개 HTML과 `data.js`, `app.js`, `shop.js`를 읽어 분석했습니다.
브라우저에서 실제 화면 비교·클릭 검증은 하지 않았습니다.
원본은 HTML·CSS·일반 JavaScript로 구성된 다중 페이지 사이트입니다.

| 영역 | 원본에서 확인한 구성 |
| --- | --- |
| 홈 | DAY RUN / NIGHT RUN 전환, 시간대별 추천, Starter Gear |
| Shoe Finder | 발 앞쪽 너비·지지감·쿠션감·달리는 길 선택, 추천 러닝화 비교 |
| 상품 목록 | 전체·러닝화·의류·액세서리, 시간대/지형 필터, 가격 정렬 |
| 상품 상세 | 상품 설명, 사이즈·너비 선택, 조건 비교, 신발 구조 안내, 관련 상품 |
| 공통 기능 | 검색, 입문 가이드, 장바구니 수량 조절·합계 |

원본 상품은 러닝화 6개와 기타 용품 8개로 총 14개입니다.
확인한 공개 코드에는 로그인·회원가입·서버 주문·결제 기능이 없습니다.
상품과 가격은 시안용 예시입니다.

### 러닝화 추천 규칙

원본은 네 가지 선택 조건을 상품 사양과 비교하는 점수 방식입니다.

1. 조건이 같으면 해당 항목을 일치로 처리합니다.
2. 너비 사양이 `null`이면 일반·와이드 양쪽을 지원하므로 일치로 처리합니다.
3. 정렬 키는 `일치 개수 × 10 + 지형 일치 × 4 + 너비 일치 × 2`입니다.
4. 상위 3개를 먼저 보여주고 나머지를 펼칩니다.

추천 기능을 개발할 때 이 계산을 UI와 분리하는 구조를 권장합니다.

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
페이지 연결 방식과 라우터 도입은 화면 구현 단계에서 정합니다.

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

상품 정보는 여러 페이지에 중복 작성하지 않고 `products.json`에서 공유합니다.
사이즈·장바구니 데이터 구조는 해당 기능을 개발할 때 추가로 정합니다.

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
- 참고 사이트의 기능 분석과 현재 구현 상태를 구분해서 관리합니다.

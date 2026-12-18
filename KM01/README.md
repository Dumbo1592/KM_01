# KM:01 — 러닝 스토어

첫 러닝을 시작하는 사용자가 러닝화와 용품을 탐색하는 React 프론트엔드 프로젝트입니다.
사용자가 제공한 [PaceForm 참고 사이트](https://paceform-run.glassy-auk-7507.chatgpt.site/)의 실제 표시 브랜드는 **KM:01**입니다.

## 분석 기준

- 분석일: 2026-12-18
- 공개 HTML 및 `data.js`, `app.js`, `shop.js`를 읽어 화면 구성과 동작을 확인했습니다.
- 원본은 HTML·CSS·일반 JavaScript의 다중 페이지 구성입니다.
- 브라우저를 통한 화면 비교·실제 클릭 검증은 수행하지 않았습니다.
- 이 저장소에는 원본 소스 전체를 복사하지 않고 React 개발 골격과 예시 상품 데이터를 작성했습니다.

## 원본 사이트의 화면과 기능

| 화면 | 확인한 구성 | React에서 담당할 영역 |
| --- | --- | --- |
| 홈 (`index.html`) | DAY RUN / NIGHT RUN, 수동·자동 전환, 시간대별 추천 3개, Starter Gear | `pages/Home.jsx` |
| Shoe Finder | 발 앞쪽 너비·지지감·쿠션감·달리는 길 선택, 구조 이미지, 상위 3켤레와 추가 결과 | 향후 `components/ShoeFinder.jsx` |
| 상품 목록 (`list.html`) | 전체·러닝화·의류·액세서리, 주간·야간 또는 도로·트레일 필터, 가격 정렬 | `pages/ProductList.jsx` |
| 상품 상세 (`detail.html?id=...`) | 상품 정보, 너비·사이즈 선택, 조건 비교, 신발 구조, 관련 상품 | `pages/ProductDetail.jsx` |
| 공통 대화상자 | 검색, 입문 가이드, 장바구니 수량·합계 | 향후 `components/Modal.jsx`, `CartDialog.jsx`, `BeginnerGuide.jsx` |

원본은 러닝화 6개와 기타 용품 8개, 총 **14개 상품**을 사용합니다.
로그인·회원가입·서버 API·주문·결제 기능은 확인한 공개 코드에 없습니다.

### 추천 규칙

원본의 러닝화 추천은 AI가 아닌 조건 점수 계산입니다.

1. 네 항목 각각이 사용자 선택과 같으면 1점입니다.
2. 너비 값이 `null`인 모델은 일반·와이드 양쪽을 지원하므로 너비 조건을 일치로 봅니다.
3. 정렬 키는 `일치 개수 × 10 + 지형 일치 × 4 + 너비 일치 × 2`입니다.
4. 정렬 상위 3개를 먼저 보여주고 나머지를 펼칩니다.

이 규칙은 향후 `src/utils/recommendShoes.js`로 분리하고, 홈과 목록·상세가 같은 결과를 사용하도록 구성합니다.
현재 골격에는 추천 계산을 아직 구현하지 않았습니다.

## 현재 구현 범위

- React + Vite 실행 환경 및 정적 호스팅에 사용할 수 있는 HashRouter
- 공통 Header·Footer와 홈·목록·상세 라우팅
- 홈의 수동 Day/Night 전환과 추천 용품 3개
- 상품 14개를 `products.json`으로 통합
- 목록의 검색·카테고리·시간대 필터·가격 정렬
- 상품 상세 정보와 러닝화 사양 표시
- 존재하지 않는 상품·경로, 검색 결과 없음 처리
- 기본 반응형 레이아웃 및 키보드 포커스 표시

이미지는 자리 표시 영역입니다. `public/images/`는 실제 이미지 배치를 위한 디렉토리이며,
상품 데이터의 `image: null`은 이미지가 아직 준비되지 않았음을 뜻합니다.
Shoe Finder의 실제 추천, 자동 Day/Night 전환, 사이즈 선택, 장바구니,
가이드 모달과 상세 구조 이미지는 **다음 개발 단계**입니다.
원본 디자인을 완전히 재현한 사이트나 구매 가능한 쇼핑몰은 아닙니다.

## 프로젝트 구조

```text
KM01/
├── public/
│   └── images/                 # 상품·히어로·신발 구조 이미지
├── src/
│   ├── pages/
│   │   ├── Home.jsx            # 주간/야간 홈과 추천 영역
│   │   ├── ProductList.jsx     # 검색·필터·정렬
│   │   └── ProductDetail.jsx   # 상품 ID로 상세 조회
│   ├── components/
│   │   ├── Header.jsx         # 브랜드와 공통 메뉴
│   │   ├── Footer.jsx         # 공통 하단 안내
│   │   └── ProductCard.jsx    # 홈·목록에서 재사용
│   ├── styles/
│   │   ├── global.css         # 공통 레이아웃·기본 스타일
│   │   ├── Home.css
│   │   ├── ProductList.css
│   │   └── ProductDetail.css
│   ├── data/
│   │   └── products.json      # 단일 상품 데이터 원본
│   ├── main.jsx               # React 시작점과 HashRouter
│   └── App.jsx                # 공통 레이아웃과 Routes
├── README.md
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 아키텍처와 데이터 흐름

```text
index.html
  └─ main.jsx (StrictMode + HashRouter)
      └─ App.jsx
          ├─ Header
          ├─ Routes
          │   ├─ Home ────────────┐
          │   ├─ ProductList ─────┼─ products.json → ProductCard
          │   └─ ProductDetail ──┘
          └─ Footer
```

- **pages**: 주소에 대응하는 화면과 해당 화면의 상태를 담당합니다.
- **components**: 페이지 사이에서 반복되는 UI를 담당합니다.
- **styles**: 공통 스타일과 페이지 스타일을 분리합니다.
- **data**: UI에 종속되지 않는 상품 정보를 보관합니다.
- **App**: 라우팅·공통 레이아웃만 담당합니다.
- **main**: React 시작과 라우터 연결만 담당합니다.

복잡한 전역 상태 라이브러리는 도입하지 않습니다.
현재 홈 시간대는 `useState`, 목록 필터·검색·정렬은 URL 쿼리로 관리합니다.
목록 URL을 복사하거나 새로고침해도 필터가 유지됩니다.

### 라우팅

| URL | 컴포넌트 |
| --- | --- |
| `/#/` | Home |
| `/#/products` | ProductList |
| `/#/products?category=shoes&time=day&sort=price-asc` | 필터가 적용된 목록 |
| `/#/products?q=Ghost` | 검색 결과 |
| `/#/products/ghost-max-3` | ProductDetail |
| 그 외 경로 | 찾을 수 없음 안내 |

HashRouter를 사용하므로 정적 호스트에서 별도의 SPA 경로 재작성 없이 새로고침할 수 있습니다.
추후 BrowserRouter로 변경하면 배포 서버에 `index.html` 폴백 설정이 필요합니다.

### 상품 데이터 계약

| 필드 | 의미 |
| --- | --- |
| `id` | URL·장바구니에 사용할 고유 문자열 |
| `name`, `brand` | 상품 이름·브랜드 |
| `category` | `shoes` / `apparel` / `accessories` |
| `price` | 원 단위 정수 |
| `description`, `info` | 요약·상세 설명 |
| `image` | 이미지 경로 또는 미준비 시 `null` |
| `availableTimes` | 시간대 필터에 포함될 `day` / `night` |
| `featuredTimes` | 홈 추천에 노출할 시간대 |
| `fit` | 러닝화 사양 객체, 용품은 `null` |

`fit` 예시:

```json
{
  "width": null,
  "support": 0,
  "cushion": 1,
  "terrain": "road"
}
```

`width`: `0`은 일반, `null`은 일반·와이드 지원.
`support`: `0`은 자유롭게, `1`은 든든하게.
`cushion`: `0`은 적당히, `1`은 푹신하게.
`terrain`: `road` 또는 `trail`.
예시 데이터의 `brand`는 원본 화면 표기 기준이며 실제 제조·판매 관계를 보증하지 않습니다.

## 다음 구현 순서

1. **이미지 연결**: 사용 권한을 확인한 이미지들을 `public/images/`에 넣고 상품 카드·상세에 연결합니다.
2. **Shoe Finder**: `ShoeFinder.jsx`, `FitControls.jsx`, `recommendShoes.js`를 추가합니다.
   선택 조건은 `{ width, support, cushion, terrain }` 형태로 저장하고 홈·목록·상세에서 공유합니다.
3. **상세 옵션**: 신발 사이즈 230~290mm(5mm 단위), 해당 상품의 너비, 의류·양말 사이즈를 분리합니다.
   필요한 옵션을 선택하기 전에는 담기를 막습니다.
4. **장바구니**: `CartProvider`와 `CartDialog`를 추가합니다.
   항목은 `{ productId, size, width, quantity }`로 관리하고 상품+옵션 조합으로 합칩니다.
   합계는 표시 시 계산하며 원본의 `bag` 대신 `km01.cart.v1` 같은 프로젝트 전용 키를 사용합니다.
5. **영속 상태**: 추천 조건은 `km01.fit.v1`으로 저장합니다.
   localStorage를 읽을 때 JSON 손상·버전·상품 ID·수량을 검증하고 잘못된 값은 초기화합니다.
6. **홈 확장**: 시간대 자동 전환/일시정지, 입문 가이드, 상품 슬라이더를 추가합니다.
   자동 전환은 사용자가 멈출 수 있어야 하며 모달 사용·탭 비활성화 중에는 중지합니다.
7. **백엔드 연동**: 실제 재고·가격·인증·주문이 필요해지면 `src/services/`에 API 모듈을 추가합니다.
   결제 성공 여부나 주문 금액을 localStorage 값으로 확정하지 않습니다.

추천 함수는 네 조건 일치·너비 `null`·동점 우선순위를 검증하고,
장바구니는 옵션별 합치기·0개 삭제·손상된 저장값 복구를 검증합니다.
모달 구현 시에는 포커스 이동·ESC 닫기·닫은 후 버튼으로 포커스 복귀를 확인합니다.

## 실행

Node.js **22.12 이상**과 npm이 필요합니다.
저장소 루트가 아니라 `KM01` 디렉토리에서 실행합니다.

```powershell
cd KM01
npm ci
npm run dev
```

터미널에 표시된 주소를 브라우저에서 엽니다.
`App.jsx`를 직접 열거나 Live Server로 실행하는 방식이 아닙니다.

```powershell
npm run build
npm run preview
```

빌드 결과는 `dist/`에 생성됩니다.
`node_modules/`, `dist/`, 환경 변수 파일은 Git에서 제외하며 `package-lock.json`은 함께 관리합니다.

## 개발 규칙

- 컴포넌트 이름은 대문자로 시작합니다: `Header`, `ProductCard`.
- 같은 폴더의 파일: `import Header from "./Header.jsx"`.
- 상위 폴더의 파일: `import ProductCard from "../components/ProductCard.jsx"`.
- 패키지: `import { useState } from "react"`.
- 파일 경로의 대소문자를 실제 파일 이름과 맞춥니다.
- 상품 정보를 페이지에 중복 작성하지 않고 `products.json`에서 읽습니다.
- 이미지가 추가되면 상품 사진은 상품명 대체 텍스트를, 설명용 그림은 의미 있는 설명을 제공합니다.
- 원본 사이트의 이미지를 임의로 재배포하지 않습니다. 사용 권한을 확인하고 연결합니다.

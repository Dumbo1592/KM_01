# KM:01 — 러닝 스토어

첫 러닝을 준비하는 사용자를 위한 팀 React 프로젝트입니다.

## 지정된 개발 파일 구조

```text
km01-project/
├── index.html · package.json · package-lock.json · vite.config.js
├── .gitignore · README.md · vercel.json
├── public/images/ → banner/ · item/ · finder/ · icon/ · logo/
└── src/
    ├── main.jsx · App.jsx
    ├── pages/ → HomePage.jsx · ListPage.jsx · DetailPage.jsx
    ├── styles/common.css · data/items.js
    └── components/
        ├── common/ → Header · Footer · ItemCard · ItemCardWide · CartPanel · RunGuide · SearchPanel · GearMenu
        ├── home/ → MainBanner · DayNightList · ShoeFinder · ShoeResult · ShoeResultCard · StarterGear
        │           └ 메인 배너 전환 기능 : BannerAuto.jsx · BannerFade.jsx · BannerJS.css
        ├── list/ → ItemFilter · ItemList
        └── detail/ → ItemInfo · ItemDetail · Review · Delivery
```

components의 각 이름에는 JSX와 CSS 한 쌍이 있습니다. 메인 배너 전환 기능만 JSX 두 개(BannerAuto · BannerFade)가 CSS 하나(BannerJS.css)를 함께 씁니다.

| 새로 생긴 파일 | 하는 일 |
| --- | --- |
| common/SearchPanel | 상단 검색 창 : 상품 검색, 추천 검색어, 검색 결과 목록 |
| common/GearMenu | 상단 '러닝 용품' 메뉴(GEAR INDEX) : 분류별 상품 바로가기 |
| home/BannerAuto | 메인 배너 5초 자동 전환, 창 열리면 멈춤, 홈 떠나면 주간으로 |
| home/BannerFade | 메인 배너 주간 글 ↔ 야간 글 서서히 바뀜 |
| home/BannerJS.css | 메인 배너 사진 서서히 바뀜, DAY/NIGHT 연두 판 이동, 넓은 화면 높이 |

- [화면 와이어프레임](../docs/reference/03_%EC%99%80%EC%9D%B4%EC%96%B4%ED%94%84%EB%A0%88%EC%9E%84.html)

## 담당과 연결

| 담당 | 홈 | 관련 영역·업무 |
| --- | --- | --- |
| PSY | 메인 배너 | 상단 메뉴·하단 안내·검색 패널(상품 검색·추천 검색어·결과 없음 화면), 발표 |
| SH | 러닝화 찾기(슈파인더) | 입문 가이드 창·상세 바로가기 탭·배송 안내, 메인 배너 파일 정리(PSY 코드·JS 기능 분리), 상세·추천 결과 폭 고정과 px 정리, GitHub·PR·README |
| JS | 추천 러닝화 결과 | 상품 정보와 옵션·리뷰와 사용 팁, 에셋·상품 데이터, 메인 배너 전환 기능(자동 전환·서서히 바뀜·연두 판), 헤더·추천 목록 주간·야간 전환 효과, 창 열리면 타이머 멈춤, 장바구니 전체 지우기·스크롤 막대 |
| WJ | 시간대별 추천·입문 장비 | 상품 카드·장바구니·목록 필터·상품 목록·상세 정보·상품 메뉴(GEAR INDEX)·404 페이지·앱 시작과 페이지 연결·홈 화면·공통 CSS·배포 |

공통 props와 한글 데이터 필드명은 원본 명세를 따릅니다. 같은 상태는 공통 부모에서 관리하고 자식은 값과 콜백을 받습니다.

## 12/28 바뀐 부분

- **반응형 안 함, 폭 고정** : 화면이 좁아져도 칸이 줄지 않고 잘립니다. 내용 폭은 1312px(1440 − 양옆 64)입니다. 상세 페이지의 사용 팁·AI 리뷰 요약·바로가기 탭·상품 칸도 같은 방식으로 맞췄고, 크기를 바꾸던 태블릿·모바일 규칙은 지웠습니다.
- **단위는 px** : 상세·추천 결과 CSS에 있던 rem을 같은 크기의 px로 바꿨습니다(1rem = 16px).
- **메인 배너 파일 분리** : MainBanner는 PSY 코드 원형을 유지하고, JS가 추가한 전환 기능은 BannerAuto · BannerFade · BannerJS.css로 옮겼습니다. 자세한 내용은 [메인 배너 파일 구조 변경](../docs/%EB%A9%94%EC%9D%B8%EB%B0%B0%EB%84%88_%ED%8C%8C%EC%9D%BC%EA%B5%AC%EC%A1%B0_%EB%B3%80%EA%B2%BD.md)을 봅니다.
- **배포** : main에 머지되면 Vercel(km-01.vercel.app)에 자동으로 반영됩니다.

## 자료 차이와 범위

- 상품 데이터는 `src/data/items.js`의 23개(러닝화 9·의류 6·액세서리 8)입니다.
- 시간대는 주간/야간, 질문은 노면·쿠션·발너비·뒤꿈치 네 개입니다. 데이터 허용값은 items.js를 확인합니다.
- Finder 참고 이미지 8장과 기존 제작 계획 12장은 다릅니다. 대응표를 합의한 뒤 구현합니다.
- 로그인·서버·실제 주문·결제는 범위 밖입니다. 검색과 장바구니 동작은 선택 기능입니다.

## 실행 위치

저장소 루트에서 아래 명령을 실행합니다. Git 명령은 담당 브랜치에서 수행합니다.

```bash
cd km01-project
npm ci
npm run dev
```

등록된 스크립트는 dev·build·preview입니다. check·lint·test는 아직 없습니다. Node 지원 범위는 package.json의 engines를 확인하고 팀에서 같은 버전을 사용합니다.

## 4인 팀 Git 협업 규칙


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
npm --prefix km01-project run build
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

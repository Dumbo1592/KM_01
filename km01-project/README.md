# KM:01 — 러닝 스토어 개발 틀과 가이드

첫 러닝을 준비하는 사용자를 위한 5인 팀 React 프로젝트입니다. **기능 구현 없이 폴더·빈 개발 파일과 파일별 명세를 준비한 상태**입니다.

## 현재 상태

- 사용자 지정 폴더명·파일명에 맞춘 구조이며, 컴포넌트 JSX·CSS와 페이지·items.js·common.css는 빈 파일입니다.
- 기존 main.jsx·App.jsx·Vite 설정은 유지했습니다. App은 null을 반환하므로 빈 화면이 정상입니다.
- 상품 데이터·이미지·라우터·추천·필터·옵션·가이드 창 기능은 구현하거나 복사하지 않았습니다.
- vercel.json은 빈 자리만 준비했습니다. 유효한 JSON과 배포 설정은 이후 작성해야 합니다.
- package-lock.json은 기존 파일을 보존했습니다. 새 설치 파일을 생성한 상태가 아닙니다.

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
        ├── common/ → Header · Footer · ItemCard · RunGuide
        ├── home/ → MainBanner · DayNightList · ShoeFinder · ShoeResult · StarterGear
        ├── list/ → ItemFilter · ItemList
        └── detail/ → ItemInfo · ItemOption · ItemDetail · Review · Delivery
```

components의 각 이름에는 JSX와 CSS 한 쌍이 있습니다. 개발 파일은 가이드·.gitkeep을 제외하고 46개입니다. 임의로 추가했던 utils·DetailTabs·RelatedProducts·images/shoes는 빈 자리만 있었음을 확인한 뒤 제거했습니다.

## 개발할 때 옆에서 보는 명세

예: `src/components/home/MainBanner.jsx`와 `MainBanner.css` 옆의 **MainBanner.guide.html**을 더블클릭해 브라우저에서 읽습니다. 가이드에는 담당·화면 배치·요소별 치수·데이터 형식·부모 props·사용 동작·우선순위·예외·완료 기준이 있습니다.

페이지·진입점·App·데이터·공통 스타일·설정에도 가이드를 배치했습니다. 가이드는 문서이며 기능 구현 파일이 아닙니다.

- [전체 개발 가이드 목록](../docs/index.html)
- [원본 개발가이드](../docs/reference/01_%EA%B0%9C%EB%B0%9C%EA%B0%80%EC%9D%B4%EB%93%9C.html)
- [화면 와이어프레임](../docs/reference/03_%EC%99%80%EC%9D%B4%EC%96%B4%ED%94%84%EB%A0%88%EC%9E%84.html)

## 담당과 연결

| 담당 | 홈 | 관련 영역·업무 |
| --- | --- | --- |
| PSY | H01 | C01·C02·C04·D05, 발표 |
| MJ | H02 | L01·L02·D03, 발표 자료 |
| SH | H03 | D02, GitHub·PR·README |
| JS | H04 | D01·D04, 에셋 |
| WJ | H05 | C03·main·App·HomePage·common.css·items.js·배포 |

공통 props와 한글 데이터 필드명은 원본 명세를 따릅니다. 같은 상태는 공통 부모에서 관리하고 자식은 값과 콜백을 받습니다.

## 자료 차이와 범위

- 최신 참고 데이터는 상품 23개(러닝화 9·의류 6·액세서리 8)입니다. 앱 items.js는 비어 있습니다.
- 시간대는 주간/야간, 질문은 노면·쿠션·발너비·뒤꿈치 네 개입니다. 데이터 허용값과 점수 규칙은 items.guide.html에 정리했습니다.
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

## 브라우저로 가이드 읽기

저장소 루트의 [GUIDE.html](../GUIDE.html)을 더블클릭합니다. 각 개발 파일 옆의 `.guide.html`도 직접 열 수 있습니다. 설치나 개발 서버 없이 화면·데이터·동작 명세를 읽을 수 있습니다. 이 README와 협업 규칙은 [README.html](README.html)에서도 읽을 수 있습니다. Markdown README는 GitHub 안내용으로 보관합니다.

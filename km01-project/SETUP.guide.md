# 설정 파일·배포 준비 · WJ

**기능 구현 전 개발 가이드입니다.**

원본: [개발가이드](../docs/reference/01_%EA%B0%9C%EB%B0%9C%EA%B0%80%EC%9D%B4%EB%93%9C.html) · [와이어프레임](../docs/reference/03_%EC%99%80%EC%9D%B4%EC%96%B4%ED%94%84%EB%A0%88%EC%9E%84.html) · [전체 가이드 목록](../docs/README.md)

작업 파일: [index.html](index.html) · [package.json](package.json) · [package-lock.json](package-lock.json) · [vite.config.js](vite.config.js) · [.gitignore](.gitignore) · [vercel.json](vercel.json)

## 파일별 개발할 부분

| 파일 | 현재 상태 | 이후 작업·확인 |
| --- | --- | --- |
| index.html | 기존 root·진입 스크립트 유지 | 언어·제목·폰트 로딩과 main.jsx 경로 확인 |
| package.json | 기존 React·Vite 환경 유지 | 라우터 도입 시 의존성과 지원 Node 범위 확인 |
| package-lock.json | 이미 있음 | npm ci 사용, 의존성 변경 시 함께 갱신 |
| vite.config.js | 기존 설정 유지 | React 플러그인과 앱 루트 확인 |
| .gitignore | 기존 제외 규칙 유지 | node_modules·dist·비밀 정보 제외 |
| vercel.json | 0바이트 빈 파일 | SPA rewrite를 이후 설정. 현재는 유효한 JSON·완성 배포 설정이 아님 |

## 명령과 경로

저장소 루트에서 cd km01-project → npm ci → npm run dev 순서로 실행합니다. 등록된 스크립트는 dev·build·preview뿐입니다. 참고 패키지의 check 스크립트는 이 저장소에 추가하지 않았습니다.

## 배포 완료 기준

- [ ] Vercel Root Directory를 km01-project로 지정
- [ ] Build Command npm run build, Output Directory dist
- [ ] vercel.json을 유효한 배포 설정으로 작성한 뒤 사용
- [ ] /items/0 직접 진입·새로고침·없는 상품 안내 확인

이 가이드는 설정 요구사항만 설명합니다. 실제 배포 설정·라이브러리 설치·기능 구현은 하지 않았습니다.

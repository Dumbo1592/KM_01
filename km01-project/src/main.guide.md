# main.jsx · 진입점 · WJ

**기능 구현 전 개발 가이드입니다.**

원본: [개발가이드](../../docs/reference/01_%EA%B0%9C%EB%B0%9C%EA%B0%80%EC%9D%B4%EB%93%9C.html) · [와이어프레임](../../docs/reference/03_%EC%99%80%EC%9D%B4%EC%96%B4%ED%94%84%EB%A0%88%EC%9E%84.html) · [전체 가이드 목록](../../docs/README.md)

작업 파일: [main.jsx](main.jsx)

## 개발할 부분

기존 React root 연결은 보존했습니다. 이후 BrowserRouter 한 개로 App을 감싸고 styles/common.css를 연결합니다. 현재 라우터 패키지 설치와 import 추가는 하지 않았습니다.

## 연결 계약과 완료 기준

- index.html의 root와 createRoot 대상이 같아야 합니다.
- BrowserRouter를 App과 페이지에 중복 배치하지 않습니다.
- [ ] /·/items·/items/0 직접 진입
- [ ] 배포 후 상세 주소 새로고침
- [ ] 공통 CSS와 React Router 의존성 설치·잠금 파일을 함께 확인

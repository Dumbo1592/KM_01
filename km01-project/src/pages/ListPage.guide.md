# ListPage · L01·L02 목록 연결 · MJ

**기능 구현 전 개발 가이드입니다.**

원본: [개발가이드](../../../docs/reference/01_%EA%B0%9C%EB%B0%9C%EA%B0%80%EC%9D%B4%EB%93%9C.html) · [와이어프레임](../../../docs/reference/03_%EC%99%80%EC%9D%B4%EC%96%B4%ED%94%84%EB%A0%88%EC%9E%84.html) · [전체 가이드 목록](../../../docs/README.md)

작업 파일: [ListPage.jsx](ListPage.jsx)

## 개발할 부분

URL의 category·하위분류·time·road·정렬 조건을 읽고 items에서 교집합을 계산합니다. 표시상품을 map으로 ItemCard에 전달하고 ItemList에 children으로 배치합니다. 필터 UI와 결과가 같은 URL을 기준으로 동작해야 합니다.

## 데이터 계약

- 선택분류·선택시간대·필터변경·전체수를 ItemFilter에 전달합니다. 전체수와 결과 수의 의미를 UI 담당자와 구분합니다.
- 주소의 day/night는 데이터의 주간/야간으로 연결합니다. wear는 의류이며 노면 road와 시간대 time을 혼동하지 않습니다.
- 표시상품은 원본 items에서 계산합니다. 정렬 때문에 공유 배열을 직접 바꾸지 않습니다.
- ItemCard에는 상품정보 객체와 표시형태 목록을 전달합니다. key는 배열 위치가 아닌 상품.id입니다.

## 완료 기준

- [ ] /items 전체 목록과 0번·마지막 상품 상세 링크 확인
- [ ] /items?time=night 직접 진입과 뒤로 가기 확인
- [ ] /items?time=night&category=wear 교집합 확인
- [ ] /items?category=wear&road=trail 등의 0건 안내와 초기화 확인
- [ ] 가격 정렬 후 상품 ID·사진·상세 주소 일치
- [ ] 최신 참고 데이터는 전체 23개이나 실제 수는 items에서 계산

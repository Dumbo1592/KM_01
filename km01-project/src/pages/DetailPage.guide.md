# DetailPage · D01 상세 조회·연결 · JS

**기능 구현 전 개발 가이드입니다.**

원본: [개발가이드](../../../docs/reference/01_%EA%B0%9C%EB%B0%9C%EA%B0%80%EC%9D%B4%EB%93%9C.html) · [와이어프레임](../../../docs/reference/03_%EC%99%80%EC%9D%B4%EC%96%B4%ED%94%84%EB%A0%88%EC%9E%84.html) · [전체 가이드 목록](../../../docs/README.md)

작업 파일: [DetailPage.jsx](DetailPage.jsx)

## 개발할 부분

useParams로 경로 id를 읽고 유효한 정수인지 확인한 뒤 items에서 find합니다. 조회 성공 시에만 상품정보를 D01~D05에 전달합니다. ID 0은 정상 상품입니다.

## 화면 연결 명세

- 상단: ItemInfo → ItemOption → 바로가기 탭
- 러닝화 본문: Review(리뷰 요약) → ItemDetail(상품 정보) → Delivery(배송) → ItemDetail 담당 함께 쓰기
- 의류·액세서리 본문: ItemDetail(상품 정보) → Review(사용 팁) → Delivery(배송) → 함께 쓰기
- 탭은 reviews·info·shipping을 가리킵니다. 옵션으로 돌아가기는 D02와 합의한 ID로 연결합니다.
- D03의 표와 함께 쓰기, D05의 탭과 배송은 서로 떨어진 위치입니다. 기존 ItemDetail·Delivery 안에서 구분해 연결할 방식을 담당자끼리 합의합니다. 별도 DetailTabs·RelatedProducts 파일은 추가하지 않습니다.

## 데이터 계약과 예외

- 상품정보는 조회된 객체, 상품목록은 items 배열입니다.
- 잘못된 id와 없는 상품은 안내·목록 복귀 링크를 표시하고 자식 렌더를 중단합니다.
- 상품이 바뀌면 옵션 선택이 초기화되도록 ItemOption 담당과 연결을 맞춥니다.

## 완료 기준

- [ ] /items/0·/items/1 정상 조회
- [ ] /items/999·/items/abc 안내, undefined 필드 접근 오류 없음
- [ ] 1번 260 선택 후 6번은 의류 옵션, 7번은 단일 옵션 표시
- [ ] 러닝화 RUN FIT·리뷰와 일반 용품 GEAR FIT·사용 팁 구분
- [ ] 세 탭 이동과 관련 상품 상세 이동 확인

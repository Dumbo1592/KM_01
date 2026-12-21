# 개발 가이드 목록

JSX·CSS 옆의 `파일명.guide.html`를 열면 해당 파일의 화면·치수·데이터·동작·예외·완료 기준을 함께 볼 수 있습니다. 개발 소스는 틀만 준비한 상태이며 가이드의 요구사항을 구현한 상태가 아닙니다.

## 영역별 명세

| 번호 | 담당 | 작업 파일 | 가이드 |
| --- | --- | --- | --- |
| C01 | PSY | Header.jsx + .css | [상단 메뉴](../km01-project/src/components/common/Header.guide.html) |
| C02 | PSY | Footer.jsx + .css | [하단 안내](../km01-project/src/components/common/Footer.guide.html) |
| C03 | WJ | ItemCard.jsx + .css | [상품 카드](../km01-project/src/components/common/ItemCard.guide.html) |
| C04 | PSY | RunGuide.jsx + .css | [입문 가이드](../km01-project/src/components/common/RunGuide.guide.html) |
| H01 | PSY | MainBanner.jsx + .css | [메인 배너](../km01-project/src/components/home/MainBanner.guide.html) |
| H02 | MJ | DayNightList.jsx + .css | [시간대별 추천](../km01-project/src/components/home/DayNightList.guide.html) |
| H03 | SH | ShoeFinder.jsx + .css | [러닝화 찾기](../km01-project/src/components/home/ShoeFinder.guide.html) |
| H04 | JS | ShoeResult.jsx + .css | [추천 결과와 비교](../km01-project/src/components/home/ShoeResult.guide.html) |
| H05 | WJ | StarterGear.jsx + .css | [입문 장비 슬라이드](../km01-project/src/components/home/StarterGear.guide.html) |
| L01 | MJ | ItemFilter.jsx + .css | [상품 필터](../km01-project/src/components/list/ItemFilter.guide.html) |
| L02 | MJ | ItemList.jsx + .css | [상품 목록](../km01-project/src/components/list/ItemList.guide.html) |
| D01 | JS | ItemInfo.jsx + .css | [상품 정보와 특징](../km01-project/src/components/detail/ItemInfo.guide.html) |
| D02 | SH | ItemOption.jsx + .css | [상품 옵션](../km01-project/src/components/detail/ItemOption.guide.html) |
| D03 | MJ | ItemDetail.jsx + .css | [상품 정보와 함께 쓰기](../km01-project/src/components/detail/ItemDetail.guide.html) |
| D04 | JS | Review.jsx + .css | [AI 리뷰 요약 · 사용 팁](../km01-project/src/components/detail/Review.guide.html) |
| D05 | PSY | Delivery.jsx + .css | [바로가기 탭과 배송](../km01-project/src/components/detail/Delivery.guide.html) |

## 페이지·공통 연결

- [설정·배포](../km01-project/SETUP.guide.html)
- [진입점](../km01-project/src/main.guide.html)
- [라우팅·레이아웃](../km01-project/src/App.guide.html)
- [홈 상태](../km01-project/src/pages/HomePage.guide.html)
- [목록 연결](../km01-project/src/pages/ListPage.guide.html)
- [상세 조회](../km01-project/src/pages/DetailPage.guide.html)
- [상품 데이터](../km01-project/src/data/items.guide.html)
- [공통 디자인](../km01-project/src/styles/common.guide.html)

## 원본 HTML

- [00_초반세팅.html](reference/00_%EC%B4%88%EB%B0%98%EC%84%B8%ED%8C%85.html)
- [01_개발가이드.html](reference/01_%EA%B0%9C%EB%B0%9C%EA%B0%80%EC%9D%B4%EB%93%9C.html)
- [02_학습자료.html](reference/02_%ED%95%99%EC%8A%B5%EC%9E%90%EB%A3%8C.html)
- [03_와이어프레임.html](reference/03_%EC%99%80%EC%9D%B4%EC%96%B4%ED%94%84%EB%A0%88%EC%9E%84.html)

저장소를 내려받은 뒤 루트의 GUIDE.html 또는 docs/index.html을 더블클릭하면 브라우저에서 가이드를 읽을 수 있습니다. 파일별 가이드는 설치나 개발 서버 없이 열립니다. GitHub에서 HTML 링크를 누르면 소스가 표시되므로 전체 저장소를 받은 뒤 로컬에서 여세요. 원본 HTML도 브라우저로 열어 대화형 명세와 도식을 확인할 수 있습니다. 상대경로와 해시 링크를 보존하기 위해 원본 4개는 같은 폴더에 배치했습니다. 원본 안의 코드 예시는 참고 자료이며 앱 코드에 적용하지 않았습니다.

## 원본 자료 차이

- 일부 원문의 상품 14개·러닝화 6개는 과거 예시, 최신 ZIP 데이터는 23개·9개입니다.
- Finder는 원본 파일 8장과 기존 제작 계획 12장이 다릅니다. 모든 선택 조합의 이미지 대응은 합의가 필요합니다.
- 데이터·props는 HTML의 한글 필드와 items.js 명칭을 따릅니다. 임의 영문 변환이나 별도 유틸리티 파일은 추가하지 않았습니다.

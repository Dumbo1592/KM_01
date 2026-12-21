// 상세 페이지 · 담당 JS (D01 상품 조회)
import { items } from '../data/items.js'
import ItemInfo from '../components/detail/ItemInfo.jsx'
import ItemOption from '../components/detail/ItemOption.jsx'
import ItemDetail from '../components/detail/ItemDetail.jsx'
import Review from '../components/detail/Review.jsx'
import Delivery from '../components/detail/Delivery.jsx'

export default function DetailPage() {
  // 주소에서 id를 읽고 items에서 find로 조회할 자리
  // 실제 데이터 연결 후 없는 상품 안내와 목록 복귀 링크 추가
// 화면 순서 · D01 → D02 → D05 바로가기 탭 → 탭 순서대로 섹션(D03 상품 정보 · D04 리뷰 또는 사용 팁 · D05 배송) → D03 함께 쓰기
// 탭 순서는 러닝화와 의류·액세서리가 달라요 (01 개발가이드 D05 참고)
  const 상품정보 = undefined

  return (
    <>
      <ItemInfo 상품정보={상품정보} />
      <ItemOption 상품정보={상품정보} />
      <ItemDetail 상품정보={상품정보} 상품목록={items} />
      <Review 상품정보={상품정보} />
      <Delivery 상품정보={상품정보} />
    </>
  )
}

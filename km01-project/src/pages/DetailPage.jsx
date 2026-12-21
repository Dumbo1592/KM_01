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
  // 화면 순서와 탭 순서(러닝화 · 의류·액세서리)는 DetailPage.guide.html 참고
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

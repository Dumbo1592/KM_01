// 상세 페이지, 담당 JS (D01). 섹션 순서와 상품 연결은 WJ가 수정 (12/23)
import { items } from '../data/items.js'
import ItemInfo from '../components/detail/ItemInfo.jsx'
import ItemDetail from '../components/detail/ItemDetail.jsx'
import Review from '../components/detail/Review.jsx'
import Delivery from '../components/detail/Delivery.jsx'

// 상품정보 : App에서 주소(/items/번호)에 맞는 상품 하나를 넘겨줌, WJ 추가 (12/23)
// 장바구니담기 : App에서 받아서 ItemInfo로 넘김, WJ 추가 (12/27)
export default function DetailPage({ 상품정보, 장바구니담기 }) {
  // 러닝화인지 : 러닝화랑 의류, 액세서리는 섹션 순서가 달라서 나눔, WJ 추가 (12/23)
  const 러닝화인가 = 상품정보.category === '러닝화'

  return (
    <>
      <ItemInfo 상품정보={상품정보} 장바구니담기={장바구니담기} />
      <Delivery 상품정보={상품정보} />
      {/* 아래 섹션 순서 : WJ 수정 (12/23), 맨 아래 설명 참고 */}
      {러닝화인가 && (
        <>
          <Review 상품정보={상품정보} />
          <ItemDetail 상품정보={상품정보} 상품목록={items} 정보표 배송 함께쓰기 />
        </>
      )}

      {!러닝화인가 && (
        <>
          <ItemDetail 상품정보={상품정보} 정보표 />
          <Review 상품정보={상품정보} />
          <ItemDetail 상품정보={상품정보} 상품목록={items} 배송 함께쓰기 />
        </>
      )}
    </>
  )
}

// 러닝화인가 && 러닝화라면 -> 순서대로 표시 (AI 리뷰 요약, 상품 정보, 배송 및 반품, 함께 쓰기)
// !러닝화인가 && 러닝화가 아니라면 (의류, 액세서리) -> 순서대로 표시 (상품 정보, 사용 팁, 배송 및 반품, 함께 쓰기)

// 섹션 순서 : 피그마 상세 기준 (12/23 WJ 수정, 예전 가이드 순서였던 것 바꿈)
// 배송 및 반품은 ItemDetail(WJ) 안에 있음. Delivery(PSY)는 바로가기 탭만
// 상품정보 없을 때는? 없는 번호는 App에서 Route가 없어서 이 페이지까지 안 옴

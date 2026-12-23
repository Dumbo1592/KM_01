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
  const 상품정보 = undefined

  // 러닝화인지 (상품정보 아직 없으면 false)
  const 런닝화인가 = 상품정보 && 상품정보.category === '러닝화'

  return (
    <>
      <ItemInfo 상품정보={상품정보} />
      <ItemOption 상품정보={상품정보} />
      <Delivery 상품정보={상품정보} />
      {런닝화인가 && (
        <>
          <Review 상품정보={상품정보} />
          <ItemDetail 상품정보={상품정보} 상품목록={items} 정보표 배송 함께쓰기 />
        </>
      )}

      {!런닝화인가 && (
        <>
          <ItemDetail 상품정보={상품정보} 정보표 />
          <Review 상품정보={상품정보} />
          <ItemDetail 상품정보={상품정보} 상품목록={items} 배송 함께쓰기 />
        </>
      )}
    </>
  )
}

// 런닝화인가 && 런닝화라면 -> 순서대로 표시 (AI 리뷰 요약 → 상품 정보 → 배송 및 반품 → 함께 쓰기)
// !런닝화인가 && 런닝화가 아니라면 (의류 악세사리) -> 순서대로 표시 (상품 정보 → 사용 팁 → 배송 및 반품 → 함께 쓰기)

// 섹션 순서 : 피그마 상세 기준 (12/23 WJ 수정, 예전 가이드 순서였던 것 바꿈)
// 배송 및 반품은 ItemDetail(WJ) 안에 있음. Delivery(PSY)는 바로가기 탭만
// 러닝화인가에 상품정보 && 붙인 이유 → 상품정보 없을 때 .category 읽으면 화면 오류남 (AI 사용)

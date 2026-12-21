// 목록 페이지 · 담당 MJ (L01 · L02)
import { items } from '../data/items.js'
import ItemFilter from '../components/list/ItemFilter.jsx'
import ItemList from '../components/list/ItemList.jsx'
import ItemCard from '../components/common/ItemCard.jsx'

export default function ListPage() {
  // 필터와 목록 반복은 이 페이지에서 작성
  const 선택분류 = undefined
  const 선택시간대 = undefined
  const 필터변경 = undefined
  const 상품정보 = undefined

  return (
    <>
      <ItemFilter 선택분류={선택분류} 선택시간대={선택시간대} 필터변경={필터변경} 전체수={items.length} />
      <ItemList>
        {/* 작업 위치 확인용 카드 한 칸 · 이후 표시상품을 map으로 연결 */}
        <ItemCard 상품정보={상품정보} 표시형태="목록" />
      </ItemList>
    </>
  )
}

// 목록 페이지 · 담당 WJ (L01 · L02)
import { items } from '../data/items.js'
import ItemFilter from '../components/list/ItemFilter.jsx'
import ItemList from '../components/list/ItemList.jsx'
import ItemCard from '../components/common/ItemCard.jsx'

export default function ListPage() {
  // 필터는 다음 작업 (L01)
  const 선택분류 = undefined
  const 선택시간대 = undefined
  const 필터변경 = undefined

  // 상품카드 깔기
  // 1. 누구를? 보이는 상품 (지금은 23개 전부, 필터 붙이면 여기서 걸러냄)
  // 2. 무엇을? 상품카드 (배지 · 특징 · 평점까지)
  // 3. 어떻게? 아래에서 map으로 하나씩, key는 상품 id
  const 보이는상품 = items

  return (
    <>
      <ItemFilter 선택분류={선택분류} 선택시간대={선택시간대} 필터변경={필터변경} 전체수={items.length} />
      <ItemList>
        {보이는상품.map((상품) => (
          <ItemCard key={상품.id} 상품정보={상품} 배지 특징 평점 />
        ))}
      </ItemList>
    </>
  )
}

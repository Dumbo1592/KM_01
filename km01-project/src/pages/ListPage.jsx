// 목록 페이지 · 담당 WJ (L01 · L02)
import { useSearchParams } from 'react-router-dom'
import { items } from '../data/items.js'
import ItemFilter from '../components/list/ItemFilter.jsx'
import ItemList from '../components/list/ItemList.jsx'
import ItemCard from '../components/common/ItemCard.jsx'

// 주소 값 → items.js 글자 (/items?category=wear&time=night)
const 분류글자 = { shoes: '러닝화', wear: '의류', acc: '액세서리' }
const 시간대글자 = { day: '주간', night: '야간' }
const 정렬글자 = { low: '낮은 가격순', high: '높은 가격순' }

export default function ListPage() {
  // [수업 이상] useSearchParams = 주소 ? 뒤 값 읽고 바꾸기
  // 기어 레일 전체보기(/items?time=day)로 오면 주간이 골라진 채로 보이게 하려고 씀 (AI 사용)
  const [주소값, set주소값] = useSearchParams()
  const 선택분류 = 분류글자[주소값.get('category')]
  const 선택시간대 = 시간대글자[주소값.get('time')]
  const 선택정렬 = 정렬글자[주소값.get('sort')] || '추천순'

  // 필터변경('time', 'night') → 주소 바꿈. 빈 값이면 그 조건 지움
  function 필터변경(종류, 값) {
    if (값) {
      주소값.set(종류, 값)
    } else {
      주소값.delete(종류)
    }
    set주소값(주소값)
  }

  // 보이는 상품
  // 1. 누구를? 상품 23개
  // 2. 무엇을? 고른 분류 + 고른 시간대 둘 다 맞는 것만 (안 골랐으면 통과)
  // 3. 어떻게? filter 두 번. 시간대는 배열이라 filter로 찾아서 1개 이상이면 통과
  const 걸러낸상품 = items
    .filter((상품) => !선택분류 || 상품.category === 선택분류)
    .filter((상품) => !선택시간대 || 상품.시간대.filter((시간) => 시간 === 선택시간대).length > 0)

  // 정렬 : 추천순은 items.js 순서 그대로
  // [수업 이상] sort = 두 개씩 비교해서 순서 바꾸기. 앞 - 뒤 가 음수면 앞이 먼저 (AI 사용)
  // [...] 로 복사하고 정렬 (sort는 원래 배열을 바꿔서)
  let 보이는상품 = 걸러낸상품
  if (선택정렬 === '낮은 가격순') {
    보이는상품 = [...걸러낸상품].sort((앞, 뒤) => 앞.price - 뒤.price)
  } else if (선택정렬 === '높은 가격순') {
    보이는상품 = [...걸러낸상품].sort((앞, 뒤) => 뒤.price - 앞.price)
  }

  // 상품카드 깔기 : map으로 하나씩, key는 상품 id
  return (
    <>
      <ItemFilter 선택분류={선택분류} 선택시간대={선택시간대} 선택정렬={선택정렬} 필터변경={필터변경} 전체수={보이는상품.length} />
      <ItemList>
        {보이는상품.map((상품) => (
          <ItemCard key={상품.id} 상품정보={상품} 배지 특징 평점 />
        ))}
      </ItemList>
    </>
  )
}
// 주소에 모르는 값(category=abc)이 오면? → 글자표에 없어서 빈 값 → 그 조건만 풀림 (AI 사용)
// 전체수에 보이는 개수 넘김 → 화면 '전체 / 23개', 주간만 고르면 '주간 / 20개' (AI 사용)

import './ShoeResult.css'
import ShoeResultCard from './ShoeResultCard'

// H04 추천 결과와 비교 · 담당 JS · 부모가 넘기는 이름은 유지
// 추천 상품 3개 · 일치 조건 · 전체 비교 · 상세 링크
// 아래 작업칸 표시를 담당 화면으로 교체
export default function ShoeResult({ 선택조건, 상품목록 }) {
  const 추천목록 = 상품목록
    .filter((상품)=>상품.category === '러닝화')
    .map((상품)=>{
      let 일치수 = 0
      if (상품.노면 === 선택조건.노면) 일치수 += 1
      if (상품.쿠션 === 선택조건.쿠션) 일치수 += 1
      if (상품.뒤꿈치 === 선택조건.뒤꿈치) 일치수 += 1
      if (상품.발너비.includes(선택조건.발너비)) 일치수 += 1
      return { ...상품, 일치수 }
    })
    .sort((a,b) => b.일치수 - a.일치수 || b.평점 - a.평점 || b.리뷰수 - a.리뷰수)
    .slice(0, 3)
  const 답한수 = Object.values(선택조건).filter((값)=>값 !== '').length
  const 조건문구 = [선택조건.발너비, 선택조건.뒤꿈치, 선택조건.쿠션, 선택조건.노면]
    .filter((값) => 값 !== '')
    .join(' · ')
  
  return (
    <section id="shoe-results" className='shoe_result'>
      <div className='shortlist_header'>
        <div>
          <p className='shortlist_section'>03 / THE SHORTLIST</p>
          <h1 className='shortlist_title'>나에게 맞는 러닝화</h1>
          <p className='shortlist_condition'> {조건문구 || '평점이 높은 순으로 추천해요'}</p>
        </div>
        <a href="#shoe-finder" className='버튼 shortlist_change'>조건 바꾸기 ↑</a>
      </div>
      
      <div className='shortlist_list'>
        {추천목록.map((신발, index) =>(
          <ShoeResultCard key={신발.id} 신발={신발} 순위={index +1} 답한수={답한수} />
        ))}  
      </div>
      <p className='shortlist_note'>추천은 선택한 네 가지 조건을 기준으로 정렬해요. 사진과 착용감은 구매 전에 확인하세요.</p>
    </section>
  )
}

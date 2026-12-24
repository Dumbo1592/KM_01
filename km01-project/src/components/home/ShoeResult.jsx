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
      if (상품.발너비 === 선택조건.발너비) 일치수 += 1
      return { ...상품, 일치수 }
    })
    .sort((a,b) => b.일치수 - a.일치수 || b.평점 - a.평점 || b.리뷰수 - a.리뷰수)
    .slice(0, 3)

  return (
    <section id="shoe-results">
      
      <p className='shortlist_section'>03 / THE SHORTLIST</p>
      <h1 className='shortlist_title'>나에게 맞는 러닝화</h1>
      
      {추천목록.map((신발, index) =>(
        <ShoeResultCard key={신발.id} 신발={신발} 순위={index +1} />
      ))}  
           
    </section>
  )
}

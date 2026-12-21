import './DayNightList.css'

// H02 시간대별 추천 · 담당 MJ · 부모가 넘기는 이름은 유지
// 추천 상품 3개 · 전체 보기
// 아래 작업칸 표시를 담당 화면으로 교체
export default function DayNightList({ 선택시간대, 상품목록 }) {
  return (
    <section className="작업칸">
      <div><b>H02</b> <strong>시간대별 추천</strong> <code>DayNightList.jsx</code></div>
      <p>추천 상품 3개 · 전체 보기</p>
    </section>
  )
}

import './ItemFilter.css'

// L01 상품 필터 · 담당 MJ · 부모가 넘기는 이름은 유지
// 목록 제목 · 전체 개수 · 주간과 야간 선택 · 분류
// 아래 작업칸 표시를 담당 화면으로 교체
export default function ItemFilter({ 선택분류, 선택시간대, 필터변경, 전체수 }) {
  return (
    <section className="작업칸">
      <div><b>L01</b> <strong>상품 필터</strong> <code>ItemFilter.jsx</code></div>
      <p>목록 제목 · 전체 개수 · 주간과 야간 선택 · 분류</p>
    </section>
  )
}

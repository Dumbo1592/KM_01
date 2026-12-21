import './StarterGear.css'

// H05 입문 장비 · 담당 WJ · 부모가 넘기는 이름은 유지
// 상품 카드 4개 · 이전과 다음 · 전체 보기
// 아래 작업칸 표시를 담당 화면으로 교체
export default function StarterGear({ 선택시간대, 상품목록 }) {
  return (
    <section className="작업칸">
      <div><b>H05</b> <strong>입문 장비</strong> <code>StarterGear.jsx</code></div>
      <p>상품 카드 4개 · 이전과 다음 · 전체 보기</p>
    </section>
  )
}

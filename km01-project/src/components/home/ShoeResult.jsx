import './ShoeResult.css'

// H04 추천 결과와 비교 · 담당 JS · 부모가 넘기는 이름은 유지
// 추천 상품 3개 · 일치 조건 · 전체 비교 · 상세 링크
// 아래 작업칸 표시를 담당 화면으로 교체
export default function ShoeResult({ 선택조건, 상품목록 }) {
  return (
    <section id="shoe-results" className="작업칸">
      <div><b>H04</b> <strong>추천 결과와 비교</strong> <code>ShoeResult.jsx</code></div>
      <p>추천 상품 3개 · 일치 조건 · 전체 비교 · 상세 링크</p>
    </section>
  )
}

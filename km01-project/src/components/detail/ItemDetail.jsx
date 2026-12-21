import './ItemDetail.css'

// D03 상품 정보와 함께 쓰기 · 담당 MJ · 부모가 넘기는 이름은 유지
// 상품 정보 표(브랜드 · 제품명 · 분류 · 발 너비 또는 상품 특징 · 사이즈)
// 함께 쓰기 좋은 용품 카드 3개(함께쓰기 번호) · 옵션으로 돌아가기
// 아래 작업칸 표시를 담당 화면으로 교체
export default function ItemDetail({ 상품정보, 상품목록 }) {
  return (
    <section className="작업칸">
      <div><b>D03</b> <strong>상품 정보와 함께 쓰기</strong> <code>ItemDetail.jsx</code></div>
      <p>상품 정보 표 · 함께 쓰기 좋은 용품 3개</p>
    </section>
  )
}

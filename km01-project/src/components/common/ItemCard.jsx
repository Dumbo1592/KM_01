import './ItemCard.css'

// C03 상품 카드 · 담당 WJ · 부모가 넘기는 이름은 유지
// 상품 사진 · 이름 · 가격 · 설명 · 상세 링크
// 아래 작업칸 표시를 담당 화면으로 교체
export default function ItemCard({ 상품정보, 표시형태 }) {
  return (
    <article className="작업칸">
      <div><b>C03</b> <strong>상품 카드</strong> <code>ItemCard.jsx</code></div>
      <p>상품 사진 · 이름 · 가격 · 설명 · 상세 링크</p>
    </article>
  )
}

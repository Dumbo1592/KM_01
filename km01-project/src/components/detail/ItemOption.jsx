import './ItemOption.css'

// D02 상품 옵션 · 담당 SH · 부모가 넘기는 이름은 유지
// 발 너비(일반 (D) · 넓게 (2E)) · 사이즈 · 장바구니에 담기 버튼
// 장바구니 동작은 3순위 선택 · 우선 버튼 화면만
// 아래 작업칸 표시를 담당 화면으로 교체
export default function ItemOption({ 상품정보 }) {
  return (
    <section className="작업칸">
      <div><b>D02</b> <strong>상품 옵션</strong> <code>ItemOption.jsx</code></div>
      <p>발 너비 · 사이즈 · 장바구니에 담기 버튼</p>
    </section>
  )
}

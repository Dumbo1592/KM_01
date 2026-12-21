import './ItemList.css'

// L02 상품 목록 · 담당 MJ · 부모가 넘기는 이름은 유지
// 카드 3열 · 결과가 없을 때 안내
// 아래 작업칸 표시를 담당 화면으로 교체
export default function ItemList({ children }) {
  return (
    <section className="작업칸">
      <div><b>L02</b> <strong>상품 목록</strong> <code>ItemList.jsx</code></div>
      <p>카드 3열 · 결과가 없을 때 안내</p>
      {children}
    </section>
  )
}

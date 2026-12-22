import './ItemList.css'

// L02 상품 목록 · 담당 WJ · 부모가 넘기는 이름은 유지
// 피그마 러닝 용품 목록 > 상품 목록 > 추천순
//
// 구조
// 상품목록 (섹션)
// └ 카드모음 : 상품카드 3열 (카드는 부모 ListPage에서 map으로 넣음)
//
// 결과 없을 때 안내는 필터(L01) 붙이고 나서
export default function ItemList({ children }) {
  return (
    <section className="상품목록">
      <div className="상품목록__카드모음 화면폭">{children}</div>
    </section>
  )
}

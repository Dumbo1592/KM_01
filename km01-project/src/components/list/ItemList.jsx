import { Link } from 'react-router-dom'
import './ItemList.css'

// L02 상품 목록 · 담당 WJ · 부모가 넘기는 이름은 유지
// 피그마 러닝 용품 목록 > 상품 목록 > 추천순
//
// 구조
// 상품목록 (섹션)
// ├ 카드모음 : 상품카드 3열 (카드는 부모 ListPage에서 map으로 넣음)
// └ 없음 : 카드가 0개일 때만
export default function ItemList({ children }) {
  return (
    <section className="상품목록">
      <div className="상품목록__카드모음 화면폭">{children}</div>
      {children.length === 0 && (
        <div className="상품목록__없음 화면폭">
          <p>조건에 맞는 상품이 없어요.</p>
          <Link to="/items" className="버튼">전체 보기</Link>
        </div>
      )}
    </section>
  )
}
// 0개 안내는 피그마에 없어서 글자 · 버튼만 둠. 지금 데이터는 분류 x 시간대 다 5개 이상이라 안 나옴 (AI 사용)
// children.length → map 결과가 배열이라 개수 셀 수 있음 (AI 사용)

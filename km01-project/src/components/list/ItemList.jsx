import { Link } from 'react-router-dom'
import './ItemList.css'

// L02 상품 목록 · 담당 WJ · 부모가 넘기는 이름은 유지
// 피그마 러닝 용품 목록 > 상품 목록 > 추천순
//
// 구조
// 상품목록 (섹션)
// ├ 카드모음 : 상품카드 3열 (카드는 부모 ListPage에서 map으로 넣음)
// └ 없음 : 카드가 0개일 때만 (가운데 안내 글자 + 전체 보기)
//
// 없는조건 : 지금 고른 시간대 (주간 · 야간). 안내 글자 앞에 붙음
export default function ItemList({ children, 없는조건 }) {
  // 안내 글자 : '주간에 해당하는 상품이 없습니다.' / 시간대 안 골랐으면 '조건에 ~'
  const 안내글자 = (없는조건 ? 없는조건 + '에' : '조건에') + ' 해당하는 상품이 없습니다.'

  return (
    <section className="상품목록">
      <div className="상품목록__카드모음 화면폭">{children}</div>
      {children.length === 0 && (
        <div className="상품목록__없음 화면폭">
          <p className="상품목록__없음글자">{안내글자}</p>
          {/* 전체 보기 : 조건 다 풀고 전체 상품으로 (12/23 WJ 확인) */}
          <Link to="/items" className="버튼">전체 보기</Link>
        </div>
      )}
    </section>
  )
}
// 0개 안내는 피그마에 없어서 WJ가 보내준 수정 이미지 기준 (12/23)
// 0개는 언제 나와? → 하위분류 + 시간대 같이 고를 때 (예: 야간 안전 + 주간). 하위분류만으론 다 2개 이상 (AI 사용)
// 문구에 왜 시간대만? → 0개는 시간대 때문에만 생겨서 그 이름을 보여줌. 시간대 없으면 '조건에'로 (AI 사용)
// children.length → map 결과가 배열이라 개수 셀 수 있음 (AI 사용)

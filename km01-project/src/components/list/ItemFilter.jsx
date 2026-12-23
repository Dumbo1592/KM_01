import { Link } from 'react-router-dom'
import './ItemFilter.css'

// L01 상품 필터 · 담당 WJ · 부모가 넘기는 이름은 유지
// 피그마 러닝 용품 목록 > 카테고리와 필터
//
// 구조
// 상품필터 (섹션)
// ├ 제목줄 : 제목칸(라벨 · ALL GEAR · 개수) · 내 러닝화 찾기 버튼
// ├ 분류줄 : 전체 · 러닝화 · 의류 · 액세서리
// └ 아래줄 : 시간대(주간 · 야간) ··· 정렬(추천순 · 낮은 가격순 · 높은 가격순)

// 필터 버튼
// 1. 누구를? 분류 버튼 4개, 시간대 버튼 2개
// 2. 무엇을? 지금 고른 것만 눌린 모양 (분류는 안 골랐으면 전체)
// 3. 어떻게? map으로 버튼 만들고, 누르면 필터변경('category', 'wear')처럼 주소 값 넘김
const 분류버튼 = [
  { 이름: '전체', 주소: '' },
  { 이름: '러닝화', 주소: 'shoes' },
  { 이름: '의류', 주소: 'wear' },
  { 이름: '액세서리', 주소: 'acc' },
]
const 시간대버튼 = [
  { 이름: '주간', 주소: 'day' },
  { 이름: '야간', 주소: 'night' },
]
const 정렬버튼 = [
  { 이름: '추천순', 주소: '' },
  { 이름: '낮은 가격순', 주소: 'low' },
  { 이름: '높은 가격순', 주소: 'high' },
]

// 분류 → 큰 제목 (피그마 '분류별 제목' 레이어)
const 제목글자 = { 러닝화: 'RUNNING SHOES', 의류: 'APPAREL', 액세서리: 'ACCESSORIES' }

export default function ItemFilter({ 선택분류, 선택시간대, 선택정렬, 필터변경, 전체수 }) {
  // 개수 앞 글자 : 고른 분류 → 없으면 고른 시간대 → 없으면 전체
  const 지금조건 = 선택분류 || 선택시간대 || '전체'

  return (
    <section className="상품필터">
      <div className="화면폭">
        <div className="상품필터__제목줄">
          <div className="상품필터__제목칸">
            <p className="상품필터__라벨">KM:01   /   GEAR INDEX</p>
            <div className="상품필터__제목묶음">
              <h1 className="상품필터__제목">{제목글자[선택분류] || 'ALL GEAR'}</h1>
              <span className="상품필터__개수">{지금조건 + ' / ' + 전체수 + '개'}</span>
            </div>
          </div>
          <Link to="/" className="버튼 버튼--강조 상품필터__찾기버튼">내 러닝화 찾기 ↗</Link>
        </div>

        {/* 분류줄 */}
        <div className="상품필터__분류줄">
          {분류버튼.map((버튼) => (
            <button
              key={버튼.이름}
              type="button"
              className="버튼"
              aria-pressed={(선택분류 || '전체') === 버튼.이름}
              onClick={() => 필터변경('category', 버튼.주소)}
            >
              {버튼.이름}
            </button>
          ))}
        </div>

        {/* 아래줄 : 왼쪽 시간대, 오른쪽 정렬 */}
        <div className="상품필터__아래줄">
          {/* 시간대 : 고른 걸 한 번 더 누르면 풀림 (빈 값 넘김) */}
          <div className="상품필터__시간대">
            {시간대버튼.map((버튼) => (
              <button
                key={버튼.이름}
                type="button"
                className="버튼"
                aria-pressed={선택시간대 === 버튼.이름}
                onClick={() => 필터변경('time', 선택시간대 === 버튼.이름 ? '' : 버튼.주소)}
              >
                {버튼.이름}
              </button>
            ))}
          </div>

          {/* 정렬 : 하나는 항상 골라져 있음 (기본 추천순) */}
          <div className="상품필터__정렬">
            {정렬버튼.map((버튼) => (
              <button
                key={버튼.이름}
                type="button"
                className="버튼 상품필터__정렬버튼"
                aria-pressed={선택정렬 === 버튼.이름}
                onClick={() => 필터변경('sort', 버튼.주소)}
              >
                {버튼.이름}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
// 액세서리 주소 acc는 피그마 · 가이드에 없어서 임시로 정함 (AI 사용)
// 피그마엔 분류 고르면 아래줄 왼쪽이 하위 분류(포장도로 · 상의 같은)로 바뀌는 레이어도 있음. 지금은 시간대만 (AI 사용)

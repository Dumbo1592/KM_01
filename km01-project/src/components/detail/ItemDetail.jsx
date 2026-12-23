import './ItemDetail.css'

// D03 상품 정보와 함께 쓰기 · 담당 WJ · 부모가 넘기는 이름은 유지
// 피그마 Drift 01 상세 > 상품 정보부터 푸터까지
//
// 구조
// 상품정보 (섹션)
// ├ 제목칸 : 라벨(02 / PRODUCT) · 상품 정보
// └ 표 : 브랜드 · 제품명 · 분류 · 발 너비
// 함께쓰기 (섹션)
// ├ 제목줄 : 함께 쓰기 좋은 용품 · 옵션으로 돌아가기
// └ 카드모음 : 상품카드 3개
//
// 지금은 틀만. 상품정보는 DetailPage(JS)에서 아직 안 넘어와서 값 칸은 비워둠
// 상품정보 오면 채울 것
// - 표 값 : 브랜드, name, category, 발너비(일반 (D) / 넓게 (2E))
// - 라벨 번호 : 러닝화 02, 의류 · 액세서리 01 (의류는 01 상품 정보, 02 사용 팁 순서)
// - 마지막 줄 : 러닝화 발 너비, 의류 · 액세서리 상품 특징
// - 함께 쓰기 카드 : 함께쓰기 번호로 상품목록에서 찾아서 <ItemCard 상품정보={상품} 배지 특징 평점 />

// 표 왼쪽 이름 (러닝화 기준)
const 표이름 = ['브랜드', '제품명', '분류', '발 너비']

export default function ItemDetail({ 상품정보, 상품목록 }) {
  return (
    <>
      <section className="상품정보" id="info">
        <div className="화면폭">
          <div className="상품정보__안">
            <div className="상품정보__제목칸">
              <p className="상품정보__라벨">02   /   PRODUCT</p>
              <h2 className="상품정보__제목">상품 정보</h2>
            </div>

            {/* 표 : map으로 한 줄씩, 값 칸은 상품정보 오면 채움 */}
            <div className="상품정보__표">
              {표이름.map((이름) => (
                <div key={이름} className="상품정보__줄">
                  <span className="상품정보__이름">{이름}</span>
                  <span className="상품정보__값"></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="함께쓰기">
        <div className="화면폭">
          <div className="함께쓰기__안">
            <div className="함께쓰기__제목줄">
              <h2 className="함께쓰기__제목">함께 쓰기 좋은 용품</h2>
              {/* 피그마는 누르면 맨 위(헤더)로 스크롤. # 은 맨 위로 감 */}
              <a href="#" className="버튼 함께쓰기__돌아가기">옵션으로 돌아가기 ↑</a>
            </div>

            {/* 카드모음 : 상품정보 오면 카드 3개 */}
            <div className="함께쓰기__카드모음"></div>
          </div>
        </div>
      </section>
    </>
  )
}
// 배송 및 반품(D05)은 피그마에서 상품 정보랑 함께 쓰기 사이에 있음. 지금 DetailPage 순서는 D03 다음 Review, Delivery라 JS랑 맞춰야 함 (AI 사용)
// 옵션으로 돌아가기 → 가이드는 D02 옵션 위치로 이동. D02 id 정해지면 # 뒤에 붙이기 (AI 사용)

import ItemCard from '../common/ItemCard.jsx'
import './ItemDetail.css'

// D03 상품 정보 · 배송 및 반품 · 함께 쓰기 · 담당 WJ · 부모가 넘기는 이름은 유지
// 피그마 Drift 01 상세 > 상품 정보부터 푸터까지
// 배송 및 반품은 원래 D05(PSY)였는데 12/23부터 WJ가 가져옴 (PSY는 바로가기 탭만)
//
// 쓰는 법 (DetailPage)
// 러닝화 : <ItemDetail 상품정보={상품정보} 상품목록={items} 정보표 배송 함께쓰기 />
// 의류 · 액세서리 : 상품 정보 → 사용 팁(JS) → 배송 순서라 두 번 나눠 씀
//   <ItemDetail 상품정보={상품정보} 정보표 />
//   <Review 상품정보={상품정보} />
//   <ItemDetail 상품정보={상품정보} 상품목록={items} 배송 함께쓰기 />
// 셋 다 안 쓰면 전부 보여줌 (지금 DetailPage 그대로 둬도 나오게)
//
// 구조
// 상품정보 (섹션)
// ├ 제목칸 : 라벨(02 / PRODUCT) · 상품 정보
// └ 표 : 브랜드 · 제품명 · 분류 · 발 너비
// 배송 (섹션)
// ├ 제목칸 : 라벨(03 / DELIVERY) · 배송 및 반품
// └ 안내 : 배송안내 두 줄
// 함께쓰기 (섹션)
// ├ 제목줄 : 함께 쓰기 좋은 용품 · 옵션으로 돌아가기
// └ 카드모음 : 상품카드 3개
//
// 상품정보는 App Route → DetailPage로 넘어옴 (12/23). 아직 남은 것
// - 표 값 : 브랜드, name, category, 발너비(일반 (D) / 넓게 (2E))
// - 라벨 번호 : 러닝화 02, 의류 · 액세서리 01 (의류는 01 상품 정보, 02 사용 팁 순서)
// - 마지막 줄 : 러닝화 발 너비, 의류 · 액세서리 상품 특징
// - 함께 쓰기 카드 : 함께쓰기 번호로 상품목록에서 찾아서 <ItemCard 상품정보={상품} 배지 특징 평점 /> → 12/23 만듦

// 표 왼쪽 이름 (러닝화 기준)
const 표이름 = ['브랜드', '제품명', '분류', '발 너비']

export default function ItemDetail({ 상품정보, 상품목록, 정보표, 배송, 함께쓰기 }) {
  // 하나도 안 골랐으면 전부 보여주기
  const 전부보기 = !정보표 && !배송 && !함께쓰기

  // 함께 쓰기 카드
  // 1. 누구를? 상품목록(23개)에서
  // 2. 무엇을? 이 상품의 함께쓰기 번호([6, 7, 8] 같은)에 맞는 상품
  // 3. 어떻게? map으로 번호 돌면서 filter로 찾고 [0]으로 하나 꺼냄
  // 예상되는 경우(없는 번호)는 filter로 빼고, 예상 못 한 오류는 try/catch로 받음
  let 함께상품 = []
  try {
    함께상품 = 상품정보.함께쓰기
      .map((번호) => 상품목록.filter((상품) => 상품.id === 번호)[0])
      .filter((상품) => 상품 !== undefined)
  } catch {
    함께상품 = []
  }

  return (
    <>
      {(정보표 || 전부보기) && (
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
      )}

      {(배송 || 전부보기) && (
      <section className="배송" id="shipping">
        <div className="화면폭">
          <div className="배송__안">
            <div className="배송__제목칸">
              <p className="배송__라벨">03   /   DELIVERY</p>
              <h2 className="배송__제목">배송 및 반품</h2>
            </div>

            {/* 안내 : items.js 배송안내 (두 줄은 \n으로 나뉘어 있음) */}
            <p className="배송__안내">{상품정보 && 상품정보.배송안내}</p>
          </div>
        </div>
      </section>
      )}

      {(함께쓰기 || 전부보기) && (
      <section className="함께쓰기">
        <div className="화면폭">
          <div className="함께쓰기__안">
            <div className="함께쓰기__제목줄">
              <h2 className="함께쓰기__제목">함께 쓰기 좋은 용품</h2>
              {/* 피그마는 누르면 맨 위(헤더)로 스크롤. # 은 맨 위로 감 */}
              <a href="#" className="버튼 함께쓰기__돌아가기">옵션으로 돌아가기 ↑</a>
            </div>

            {/* 카드모음 : 함께 쓰기 상품 카드 3개 */}
            <div className="함께쓰기__카드모음">
              {함께상품.map((상품) => (
                <ItemCard key={상품.id} 상품정보={상품} 배지 특징 평점 />
              ))}
            </div>
          </div>
        </div>
      </section>
      )}
    </>
  )
}
// {상품정보 && 상품정보.배송안내} 왜 &&? → 지금은 App Route가 늘 넘겨주지만, 안 넘어오면(undefined) 화면 오류나서 있을 때만 꺼냄 (AI 사용)
// 함께쓰기 번호가 없는 상품(99)을 가리키면? → [0]이 빈 값 → filter로 빼서 있는 카드만 나옴 (예상되는 경우) (AI 사용)
// 함께쓰기 배열이 아예 없거나 상품목록을 안 넘기면? → map에서 오류 → catch로 가서 카드 없이 나옴 (예상 못 한 경우) (AI 사용)
// 의류 첫 번째 ItemDetail(정보표만)은 상품목록을 안 넘겨서 catch로 감 → 함께 쓰기를 안 그려서 화면엔 상관없음 (AI 사용)
// 정보표 · 배송 · 함께쓰기는 true/false 값. 카드의 배지 · 특징처럼 이름만 쓰면 true (AI 사용)
// 옵션으로 돌아가기 → 가이드는 D02 옵션 위치로 이동. D02 id 정해지면 # 뒤에 붙이기 (AI 사용)

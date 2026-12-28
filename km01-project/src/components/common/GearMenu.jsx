import { Link } from 'react-router-dom'
import './GearMenu.css'

// 상품 메뉴 (Gear Index), 담당 WJ (12/28)
// 피그마 'KM:01 · 공통 헤더 메뉴' 컴포넌트 > 메뉴=러닝 용품 > 러닝 용품 드롭다운
// 헤더 '러닝 용품' 누르면 열리고 한 번 더 누르면 닫힘 (장바구니랑 같은 방식)
//
// 쓰는 법 (App) : 헤더 바로 아래에 둠. 열렸을 때만 그림
// {상품메뉴열림 && <GearMenu 상품메뉴닫기={상품메뉴닫기} />}
//
// 구조
// 상품메뉴 (패널)
// ├ 헤더 > 헤더줄 : 영문제목(GEAR INDEX), 한글제목(러닝 용품 둘러보기), 닫기버튼
// └ 칸모음 : 4칸 (러닝 용품, 러닝화, 의류, 액세서리)
//   한 칸 = 제목칸(번호 라벨 + 큰 제목) + 링크들
//   제목칸 누르면 그 분류 전체로 감 (첫 링크 '~ 전체'랑 같은 주소)

// 4칸 글자랑 주소 (목록 주소는 ListPage, ItemFilter랑 같은 값)
const 메뉴칸 = [
  {
    라벨: '01 / SHOP ALL',
    제목: '러닝 용품',
    주소: '/items',
    링크: [
      { 이름: '전체 상품', 주소: '/items' },
      { 이름: '주간 추천', 주소: '/items?time=day' },
      { 이름: '야간 추천', 주소: '/items?time=night' },
    ],
  },
  {
    라벨: '02 / RUNNING SHOES',
    제목: '러닝화',
    주소: '/items?category=shoes',
    링크: [
      { 이름: '러닝화 전체', 주소: '/items?category=shoes' },
      { 이름: '포장도로·트랙', 주소: '/items?category=shoes&road=paved' },
      { 이름: '흙길·자갈길', 주소: '/items?category=shoes&road=trail' },
    ],
  },
  {
    라벨: '03 / APPAREL',
    제목: '의류',
    주소: '/items?category=wear',
    링크: [
      { 이름: '의류 전체', 주소: '/items?category=wear' },
      { 이름: '상의', 주소: '/items?category=wear&sub=top' },
      { 이름: '하의', 주소: '/items?category=wear&sub=bottom' },
    ],
  },
  {
    라벨: '04 / ACCESSORIES',
    제목: '액세서리',
    주소: '/items?category=acc',
    링크: [
      { 이름: '액세서리 전체', 주소: '/items?category=acc' },
      { 이름: '착용 소품', 주소: '/items?category=acc&sub=wearable' },
      { 이름: '벨트·물병', 주소: '/items?category=acc&sub=belt' },
      { 이름: '야간 안전', 주소: '/items?category=acc&sub=safety' },
    ],
  },
]

export default function GearMenu({ 상품메뉴닫기 }) {
  return (
    <section className="상품메뉴" aria-label="상품 메뉴">
      {/* 헤더 : 장바구니 헤더랑 같은 모양 (아래 선은 화면 끝까지) */}
      <div className="상품메뉴__헤더">
        <div className="상품메뉴__헤더줄 화면폭">
          <h2 className="상품메뉴__영문제목">GEAR INDEX</h2>
          <p className="상품메뉴__한글제목">러닝 용품 둘러보기</p>
          <button type="button" className="상품메뉴__닫기버튼" onClick={상품메뉴닫기}>
            닫기 <span className="상품메뉴__닫기표시">×</span>
          </button>
        </div>
      </div>

      {/* 칸모음 : 링크 누르면 목록으로 가면서 메뉴 닫음 */}
      <div className="상품메뉴__칸모음 화면폭">
        {메뉴칸.map((칸) => (
          <div key={칸.제목} className="상품메뉴__칸">
            <Link to={칸.주소} className="상품메뉴__제목칸" onClick={상품메뉴닫기}>
              <span className="상품메뉴__라벨">{칸.라벨}</span>
              <strong className="상품메뉴__제목">{칸.제목}</strong>
            </Link>
            <ul className="상품메뉴__링크모음">
              {칸.링크.map((링크) => (
                <li key={링크.이름}>
                  <Link to={링크.주소} className="상품메뉴__링크" onClick={상품메뉴닫기}>
                    {링크.이름}
                    {/* ↗ : 마우스 올렸을 때만 보임 (피그마 Hover 상태) */}
                    <span className="상품메뉴__화살표" aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
// 링크를 왜 배열로 뺐어? 4칸 모양이 다 같아서 map 한 번으로 그림. 글자나 주소 바꿀 땐 위 배열만 고치면 됨
// 첫 링크만 굵은 건? 피그마에서 '~ 전체'만 700이라 CSS에서 첫 번째 li만 굵게 줌

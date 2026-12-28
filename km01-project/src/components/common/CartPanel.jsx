import { items } from '../../data/items.js'
import './CartPanel.css'
import { useState, useEffect } from "react"
// 장바구니 패널 (X02), 담당 WJ (12/23 맡음). 부모가 넘기는 이름은 유지
// 피그마 Web / 컴포넌트 페이지의 '장바구니 담은 상품 2개 (미리보기)' 프레임 기준
// 빈 상태는 피그마에 없어서 WJ가 보내준 이미지 기준
//
// 쓰는 법 (App) : 헤더 바로 아래에 둠. 열렸을 때만 그림
// {장바구니열림 && <CartPanel 담은목록={담은목록} 수량바꾸기={수량바꾸기} 상품지우기={상품지우기} 장바구니닫기={장바구니닫기} />}
//
// 담은목록 한 칸 모양 : { 상품번호: 0, 옵션: '일반 · 260 mm', 수량: 1 }
//
// 구조
// 장바구니 (패널)
// ├ 헤더 > 헤더줄 : 영문제목(YOUR BAG), 한글제목(장바구니), 닫기버튼
// └ 내용
//   ├ 목록칸 : 라벨(01 / ITEMS) 밑에 담은 상품 줄들 (없으면 빈바구니칸)
//   └ 요약칸 : 라벨(02 / SUMMARY) 밑에 합계제목, 합계금액표시, 담은수량줄, 계속둘러보기버튼
export default function CartPanel({ 담은목록, 수량바꾸기, 상품지우기, 전체지우기, 장바구니닫기 }) {
  const [스크롤중, set스크롤중] = useState(true)
  const [스크롤위치, set스크롤위치] = useState(0)

  // 스크롤이 멈추고 0.8초 뒤에 스크롤바 숨기기 (12/28 JS)
  useEffect(() => {
  if (!스크롤중) return
  const 타이머 = setTimeout(() => set스크롤중(false), 800)
  return () => clearTimeout(타이머)
  }, [스크롤중, 스크롤위치])
  // 담은 상품 찾기
  // 1. 누구를? 담은목록 한 칸씩
  // 2. 무엇을? 상품번호에 맞는 상품 정보(이름, 사진, 가격)를 붙임
  // 3. 어떻게? map으로 돌면서 filter로 찾고 [0]. 없는 번호는 filter로 뺌
  // 예상 못 한 오류(담은목록이 배열이 아님 등)는 try/catch로 받아서 빈 장바구니로
  let 보이는목록 = []
  try {
    보이는목록 = 담은목록
      .map((담은것, 순서) => ({
        ...담은것,
        순서: 순서,
        상품: items.filter((상품) => 상품.id === 담은것.상품번호)[0],
      }))
      .filter((담은것) => 담은것.상품 !== undefined)
  } catch {
    보이는목록 = []
  }

  // 합계랑 담은 수량 : 한 칸씩 더하기 (가격 x 수량, 수량)
  let 합계 = 0
  let 전체수량 = 0
  보이는목록.map((담은것) => {
    합계 = 합계 + 담은것.상품.price * 담은것.수량
    전체수량 = 전체수량 + 담은것.수량
  })

  return (
    <section className="장바구니" aria-label="장바구니">
      {/* 헤더 : 아래 선은 화면 끝까지, 안쪽 헤더줄은 화면폭 */}
      <div className="장바구니__헤더">
        <div className="장바구니__헤더줄 화면폭">
          <h2 className="장바구니__영문제목">YOUR BAG</h2>
          <p className="장바구니__한글제목">장바구니</p>
          <button type="button" className="장바구니__닫기버튼" onClick={장바구니닫기}>
            닫기 <span className="장바구니__닫기표시">×</span>
          </button>
        </div>
      </div>

      <div className="장바구니__내용 화면폭">
        {/* 목록칸 */}
        <div className="장바구니__목록칸">
          <div className="장바구니__목록상단">
            {/* 전체 삭제 버튼 (12/28 JS) */}
            <p className="장바구니__라벨">{"01  /  ITEMS"}</p>
            {보이는목록.length > 0 && (
              <button type="button" className="장바구니__전체삭제버튼" onClick={전체지우기}>
                전체 삭제
              </button>
            )}
          </div>

          {/* 담은 게 없으면 빈 안내 */}
          {보이는목록.length === 0 && (
            <div className="장바구니__빈바구니칸">
              <p className="장바구니__빈바구니제목">장바구니가 비어 있어요.</p>
              <p className="장바구니__빈바구니내용">상품 상세에서 옵션을 선택하고 담아 보세요.</p>
            </div>
          )}

          {보이는목록.length > 0 && (
            <ul className={스크롤중 ? '장바구니__목록 장바구니__목록--스크롤중' : '장바구니__목록'}
                onScroll={(e) =>{
                  set스크롤위치(e.currentTarget.scrollTop)
                  set스크롤중(true)
                }}
            >
              {보이는목록.map((담은것) => (
                <li key={담은것.순서} className="장바구니__상품">
                  <div className="장바구니__사진칸">
                    <img src={담은것.상품.imageUrl} alt={담은것.상품.name} />
                  </div>
                  <div className="장바구니__글자칸">
                    <strong className="장바구니__이름">{담은것.상품.name}</strong>
                    <span className="장바구니__옵션">{담은것.옵션}</span>
                    <span className="장바구니__가격">{담은것.상품.price.toLocaleString() + '원'}</span>
                  </div>
                  {/* 삭제 : 상품 줄 오른쪽 위 글자 버튼 (피그마 장바구니 시안) */}
                  <button type="button" className="장바구니__삭제버튼" aria-label={담은것.상품.name + ' 지우기'} onClick={() => 상품지우기(담은것.순서)}>
                    삭제
                  </button>
                  {/* 수량 : − 1 + / 1보다 작아지지 않음 (1이면 − 버튼이 안 눌림, 12/27 팀 결정) */}
                  <div className="장바구니__수량">
                    <button type="button" className="장바구니__수량버튼" aria-label="수량 빼기" disabled={담은것.수량 === 1} onClick={() => 수량바꾸기(담은것.순서, -1)}>
                      −
                    </button>
                    <span className="장바구니__수량글자">{담은것.수량}</span>
                    <button type="button" className="장바구니__수량버튼" aria-label="수량 더하기" onClick={() => 수량바꾸기(담은것.순서, 1)}>
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* 요약칸 : 왼쪽 세로선 */}
        <div className="장바구니__요약칸">
          <p className="장바구니__라벨">02  /  SUMMARY</p>
          <p className="장바구니__합계제목">합계 (원)</p>
          <p className="장바구니__합계금액표시">{합계.toLocaleString()}</p>
          <div className="장바구니__담은수량줄">
            <span className="장바구니__담은수량제목">담은 수량</span>
            <span className="장바구니__전체수량">
              <strong>{전체수량}</strong>개
            </span>
          </div>
          {/* 계속 둘러보기 : 패널 닫기 */}
          <button type="button" className="장바구니__계속둘러보기버튼" onClick={장바구니닫기}>
            계속 둘러보기 <span className="장바구니__화살표">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
// ...담은것 이 뭐지? 담은것 안의 값(상품번호, 옵션, 수량)을 그대로 펼쳐 넣고 순서랑 상품을 더 붙임
// key를 왜 순서로? 같은 상품도 옵션(사이즈)이 다르면 따로 담겨서 상품번호가 겹칠 수 있음
// map으로 합계를 왜 더하지? 배운 반복이 map이라 한 칸씩 돌면서 let 값에 더함. 돌려주는 값은 안 씀
// 없는 상품번호가 담겨 있으면? filter로 빼서 목록이랑 합계에서 빠짐 (예상되는 경우)
// 삭제 버튼이 왜 글자지? 피그마 장바구니 시안이 아이콘이 아니라 '삭제' 글자 + 밑줄이라서

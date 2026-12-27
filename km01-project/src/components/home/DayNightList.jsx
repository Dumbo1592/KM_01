import { Link } from "react-router-dom";
import ItemCardWide from "../common/ItemCardWide.jsx";
import "./DayNightList.css";

// H02 시간대별 추천 · 담당 WJ (12/22부터 MJ → WJ) · 부모가 넘기는 이름은 유지
// 와이어프레임 : 주간 7 · 8 · 6, 야간 12 · 11 · 13 순서 (items.js 추천순서)
//
// 구조
// 시간대추천 (섹션, 배너 바로 아래 띠 128)
// ├ 제목칸 : 라벨(DAY PICKS · NIGHT PICKS) · 제목(주간 추천 · 야간 추천)
// ├ 카드모음 : 가로카드 3개
// └ 전체보기 : /items?time=day · night
export default function DayNightList({ 선택시간대, 상품목록 }) {
  // 추천 상품 3개 찾기 (입문 장비 H05랑 같은 방법)
  // 1. 누구를? 현재 시간대에 추천순서가 있는 상품에서
  // 2. 무엇을? 순번 1, 2, 3 상품 하나씩
  // 3. 어떻게? map으로 순번 돌면서 filter로 찾고 [0]으로 하나 꺼냄 → [1번, 2번, 3번]
  // 예상되는 경우(없는 순번)는 filter로 빼고, 예상 못 한 오류는 try/catch로 받음
  function 추천찾기(시간대) {

    try {
      const 추천상품 = 상품목록.filter((상품) => 상품.추천순서[시간대] !== undefined);
      return ([1, 2, 3]
        .map((순번) => 추천상품.filter((상품) => 상품.추천순서[시간대] === 순번)[0])
        .filter((상품) => 상품 !== undefined));
    } catch {
      return [];
    }
  }

  const 야간 = 선택시간대 === "야간";
  // 목록 주소는 day · night 사용 (입문 장비 전체보기랑 같음)
  const 시간대주소 = 야간 ? "night" : "day";

  return (
    <section className={야간 ? "시간대추천 시간대추천--야간" : "시간대추천"}>
      <div className="시간대추천__안 화면폭">
        {/* 제목칸 */}
        <div className="시간대추천__제목칸">
          <span className="시간대추천__라벨">{야간 ? "02 / NIGHT PICKS" : "01 / DAY PICKS"}</span>
          <h2 className="시간대추천__제목">{선택시간대 + " 추천"}</h2>
        </div>

        {/* 카드모음 : 추천 상품 가로카드 3개 */}
        <div className="시간대추천__카드겹침">
        {["주간","야간"].map((시간대)=>(
          <div key={시간대} className={시간대 === 선택시간대 ? "시간대추천__카드모음 시간대추천__카드모음--보임" : "시간대추천__카드모음"}>
            {추천찾기(시간대).map((상품) => (
              <ItemCardWide key={상품.id} 상품정보={상품} />
            ))}
          </div>
        ))}
        </div>

        {/* 전체 보기 : 지금 시간대가 골라진 목록으로 */}
        <Link to={"/items?time=" + 시간대주소} className="시간대추천__전체보기">
          전체 보기 ↗
        </Link>
      </div>
    </section>
  );
}
// [0]은 왜 붙이지? → filter는 배열로 줘서, 첫 번째 하나 꺼내야 카드 나옴 (AI 사용)
// 추천순서가 2개뿐이면? → 3번이 빈 값(undefined) → 뒤 filter로 빼서 2개만 나옴 (예상되는 경우) (AI 사용)
// 상품목록을 안 넘기거나 추천순서가 없는 상품이 섞이면? → 꺼내다 오류 → catch로 가서 카드 없이 띠만 나옴 (예상 못 한 경우) (AI 사용)
// 시간대 바꾸면? → 선택시간대가 App에서 바뀌어 내려와서 카드 · 라벨 · 주소가 같이 바뀜 (AI 사용)

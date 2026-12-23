import { Link } from "react-router-dom";
import ItemCard from "../common/ItemCard.jsx";
import "./StarterGear.css";

// H05 입문 장비 · 담당 WJ · 부모가 넘기는 이름은 유지
// 피그마 홈 Starter gear 기준 (화살표 없음)
//
// 구조
// 입문장비 (섹션)
// ├ 설명칸
// │ ├ 제목칸 : 섹션명 · 제목 · 소개
// │ └ 전체보기버튼
// └ 카드모음 : 상품카드 4개
export default function StarterGear({ 선택시간대, 상품목록 }) {
  // 순번 1~4번 상품 찾기
  // 1. 누구를? 현재 시간대에 입문 순번이 있는 상품에서
  // 2. 무엇을? 순번 1, 2, 3, 4 상품 하나씩
  // 3. 어떻게? map으로 순번 돌면서 filter로 찾고 [0]으로 하나 꺼냄 → [1번, 2번, 3번, 4번]
  // 예상되는 경우(없는 순번)는 filter로 빼고, 예상 못 한 오류는 try/catch로 받음
  let 보이는상품 = [];
  try {
    const 입문상품 = 상품목록.filter((상품) => 상품.입문순서[선택시간대] !== undefined);
    보이는상품 = [1, 2, 3, 4]
      .map((순번) => 입문상품.filter((상품) => 상품.입문순서[선택시간대] === 순번)[0])
      .filter((상품) => 상품 !== undefined);
  } catch {
    보이는상품 = [];
  }

  // [0]은 왜 붙이지? → filter는 배열로 줘서, 첫 번째 하나 꺼내야 카드 나옴 (AI 사용)
  // 순번 상품이 없으면? → [0]이 빈 값(undefined) → 뒤 filter로 빼서 있는 카드만 나옴 (예상되는 경우) (AI 사용)
  // 상품에 입문순서가 아예 없거나 상품목록을 안 넘기면? → 꺼내다 오류 → catch로 가서 카드 없이 나옴 (예상 못 한 경우) (AI 사용)

  // 목록 주소는 day · night 사용
  const 시간대주소 = 선택시간대 === "야간" ? "night" : "day";

  return (
    <section className="입문장비">

      {/* 설명칸 : 왼쪽 제목칸, 오른쪽 전체보기버튼 */}
      <div className="입문장비__설명칸 화면폭">
        <div className="입문장비__제목칸">
          <span className="입문장비__섹션명">04 / THE GEAR RAIL</span>
          <h2 className="입문장비__제목">달리는데 필요한 것만.</h2>
          <p className="입문장비__소개">첫 러닝에 필요한 신발과 의류, 액세서리를 골라 보세요.</p>
        </div>
        <Link to={"/items?time=" + 시간대주소} className="버튼 입문장비__전체보기버튼">
          러닝 용품 전체 보기 ↗
        </Link>
      </div>


      {/* 카드모음 : 입문 상품 카드 4개 */}
      <div className="입문장비__카드모음 화면폭">
        {보이는상품.map((상품) => (
          <ItemCard key={상품.id} 상품정보={상품} 설명 />
        ))}
      </div>
    </section>
  );
}
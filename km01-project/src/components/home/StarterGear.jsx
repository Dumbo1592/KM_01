import { Link } from "react-router-dom";
import ItemCard from "../common/ItemCard.jsx";
import "./StarterGear.css";

// H05 입문 장비 · 담당 WJ · 부모가 넘기는 이름은 유지
// 제목 · 전체 보기 · 이전과 다음 · 상품 카드 4개
// 지금은 영역 배치만 · 이전과 다음 이동은 다음 단계에서 연결
export default function StarterGear({ 선택시간대, 상품목록 }) {
  // 현재 시간대에 입문 순번이 있는 상품만
  const 입문상품 = 상품목록.filter((상품) => 상품.입문순서[선택시간대] !== undefined);

  // 순번 1~4번 상품을 순서대로 찾는다
  const 보이는상품 = [1, 2, 3, 4].map((순번) =>
    입문상품.find((상품) => 상품.입문순서[선택시간대] === 순번),
  );

  // 목록 주소는 day · night 사용
  const 시간대주소 = 선택시간대 === "야간" ? "night" : "day";

  return (
    <section className="입문장비 홈폭">
      <div className="입문장비-머리">
        <h2>Starter Gear</h2>
        <div className="입문장비-조작">
          <Link to={`/items?time=${시간대주소}`} className="버튼">
            전체 보기
          </Link>
          <button type="button" className="버튼 입문장비-화살표" aria-label="이전 상품">
            ←
          </button>
          <button type="button" className="버튼 입문장비-화살표" aria-label="다음 상품">
            →
          </button>
        </div>
      </div>
      <div className="입문장비-레일">
        {보이는상품.map((상품) => (
          <ItemCard key={상품.id} 상품정보={상품} 표시형태="입문" />
        ))}
      </div>
    </section>
  );
}

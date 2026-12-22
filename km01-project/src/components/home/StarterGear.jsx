import { Link } from "react-router-dom";
import ItemCard from "../common/ItemCard.jsx";
import "./StarterGear.css";

// H05 입문 장비 · 담당 WJ · 부모가 넘기는 이름은 유지
// 피그마 홈 Starter gear 기준 : 제목 · 전체 보기 · 상품 카드 4개 (화살표 없음)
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
    <section className="입문장비">
      <div className="입문장비-안 화면폭">
        <div className="입문장비-머리">
          <div className="입문장비-제목">
            <span>04 / THE GEAR RAIL</span>
            <h2>달리는데 필요한 것만.</h2>
            <p>첫 러닝에 필요한 신발과 의류, 액세서리를 골라 보세요.</p>
          </div>
          <Link to={`/items?time=${시간대주소}`} className="버튼 입문장비-전체">
            러닝 용품 전체 보기 ↗
          </Link>
        </div>
        <div className="입문장비-레일">
          {보이는상품.map((상품) => (
            <ItemCard key={상품.id} 상품정보={상품} 표시형태="입문" />
          ))}
        </div>
      </div>
    </section>
  );
}

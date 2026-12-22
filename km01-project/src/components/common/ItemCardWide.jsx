// C03 상품 카드 (가로) · 담당 WJ
// 쓰는 곳 : 주간 / 야간 추천(H02)
//
// 구조
// 가로카드 (링크, 누르면 상세로)
// ├ 사진칸
// ├ 글자칸 : 이름 · 특징 · 가격 (기본)
// └ 가격 (가격오른쪽 적으면 여기로)
//
// 쓰는 법 : 사진 · 이름 · 가격은 항상, 특징은 적으면 나옴, 가격오른쪽 적으면 가격이 오른쪽 끝
// <ItemCardWide 상품정보={상품} />                  → 주간 / 야간 추천
// <ItemCardWide 상품정보={상품} 특징 가격오른쪽 />  → 검색 결과처럼
import { Link } from "react-router-dom";
import "./ItemCardWide.css";

// 러닝화 값 → 화면 글자 (세로 카드랑 같음)
// [수업 이상] 표에서 이름으로 꺼내기. 배운 삼항으로 하면 줄이 길어져서 이걸로 씀 (AI 사용)
const 쿠션글자 = { 적당히: "적당한 쿠션", 푹신하게: "푹신한 쿠션" };
const 뒤꿈치글자 = { 자유롭게: "자유로운 착용감", 든든하게: "든든한 지지" };

export default function ItemCardWide({ 상품정보, 특징, 가격오른쪽 }) {
  // 상품정보에서 항상 쓰는 것만 꺼내기 (구조분해)
  const { id, name, category, imageUrl, price } = 상품정보;
  const 가격 = price.toLocaleString() + "원";

  // 특징 줄
  // 1. 누구를? 상품 하나
  // 2. 무엇을? 러닝화는 노면 · 쿠션 · 뒤꿈치, 의류 · 액세서리는 특징 배열
  // 3. 어떻게? join으로 사이에 " · " 넣어서 한 줄로
  const 특징줄 = category === "러닝화"
    ? [상품정보.노면, 쿠션글자[상품정보.쿠션], 뒤꿈치글자[상품정보.뒤꿈치]].join(" · ")
    : 상품정보.특징.join(" · ");

  return (
    <Link to={"/items/" + id} className="가로카드">
      <div className="가로카드__사진칸">
        <img src={imageUrl} alt={name} />
      </div>

      <div className="가로카드__글자칸">
        <strong className="가로카드__이름">{name}</strong>
        {특징 && 특징줄 && <p className="가로카드__특징">{특징줄}</p>}
        {/* 가격오른쪽 안 적으면 이름 밑 */}
        {!가격오른쪽 && <span className="가로카드__가격">{가격}</span>}
      </div>

      {/* 가격오른쪽 적으면 카드 오른쪽 끝 */}
      {가격오른쪽 && <span className="가로카드__가격">{가격}</span>}
    </Link>
  );
}
// 의류인데 특징이 없으면? → 특징.join 에서 오류남. items.js 의류 · 액세서리 특징 꼭 채우기 (AI 사용)
// 가격오른쪽이랑 특징 둘 다 안 적으면? → 주간 추천 모양 그대로 (AI 사용)

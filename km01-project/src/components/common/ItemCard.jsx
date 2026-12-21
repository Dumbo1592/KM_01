// C03 상품 카드 · 담당 WJ
// 부모가 넘기는 이름: 상품정보(상품 한 개), 표시형태(목록 · 시간대 · 입문)
// 카드 전체가 상세 링크 한 개
import { Link } from "react-router-dom";
import "./ItemCard.css";

export default function ItemCard({ 상품정보, 표시형태 }) {
  return (
    <Link to={`/items/${상품정보.id}`} className={`상품카드 ${표시형태}`}>
      <img src={상품정보.imageUrl} alt={상품정보.name} />
      <div className="상품카드-제목줄">
        <strong>{상품정보.name}</strong>
        <span>₩{상품정보.price.toLocaleString()}</span>
      </div>
      <p>{상품정보.description}</p>
    </Link>
  );
}

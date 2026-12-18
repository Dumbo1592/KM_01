import { Link, useParams } from "react-router-dom";
import products from "../data/products.json";
import "../styles/ProductDetail.css";

export default function ProductDetail() {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId);
  if (!product) return <section className="section"><h1>상품을 찾을 수 없습니다.</h1><Link to="/products">상품 목록</Link></section>;

  return (
    <section className="section">
      <Link to="/products">전체 상품 보기</Link>
      <article className="product-detail">
        <div className="product-visual" aria-hidden="true">{product.category === "shoes" ? "RUNNING SHOES" : "STARTER GEAR"}</div>
        <div>
          <p>{product.brand}</p>
          <h1>{product.name}</h1>
          <strong>{product.price.toLocaleString("ko-KR")}원</strong>
          <p>{product.description}</p>
          <p>{product.info}</p>
          {product.fit && <dl>
            <dt>발 앞쪽</dt><dd>{product.fit.width === null ? "일반 / 와이드" : "일반"}</dd>
            <dt>지지감</dt><dd>{product.fit.support ? "든든하게" : "자유롭게"}</dd>
            <dt>쿠션감</dt><dd>{product.fit.cushion ? "푹신하게" : "적당히"}</dd>
            <dt>달리는 길</dt><dd>{product.fit.terrain === "trail" ? "흙길·자갈길" : "포장도로"}</dd>
          </dl>}
          <p>사이즈 선택과 장바구니는 다음 구현 단계입니다.</p>
        </div>
      </article>
    </section>
  );
}

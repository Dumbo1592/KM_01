import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link className="product-card" to={`/products/${product.id}`}>
      <div className="product-visual" aria-hidden="true">
        {product.category === "shoes" ? "RUNNING SHOES" : "STARTER GEAR"}
      </div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <strong>{product.price.toLocaleString("ko-KR")}원</strong>
    </Link>
  );
}

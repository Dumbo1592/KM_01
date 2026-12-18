import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import products from "../data/products.json";
import "../styles/ProductList.css";

export default function ProductList() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "all";
  const time = params.get("time") || "all";
  const query = params.get("q") || "";
  const sort = params.get("sort") || "recommended";
  function update(key, value) {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  }
  const rows = products.filter((product) =>
    (category === "all" || product.category === category) &&
    (time === "all" || product.availableTimes.includes(time)) &&
    (product.name + " " + product.description).toLowerCase().includes(query.trim().toLowerCase()),
  );
  if (sort !== "recommended") rows.sort((a, b) => (a.price - b.price) * (sort === "price-asc" ? 1 : -1));

  return (
    <section className="section">
      <h1>RUNNING GEAR</h1>
      <div className="filters">
        <label>검색<input type="search" value={query} onChange={(event) => update("q", event.target.value)} /></label>
        <label>카테고리<select value={category} onChange={(event) => update("category", event.target.value)}>
          <option value="all">전체</option><option value="shoes">러닝화</option><option value="apparel">의류</option><option value="accessories">액세서리</option>
        </select></label>
        <label>시간대<select value={time} onChange={(event) => update("time", event.target.value)}>
          <option value="all">전체</option><option value="day">주간</option><option value="night">야간</option>
        </select></label>
        <label>정렬<select value={sort} onChange={(event) => update("sort", event.target.value)}>
          <option value="recommended">기본순</option><option value="price-asc">낮은 가격순</option><option value="price-desc">높은 가격순</option>
        </select></label>
      </div>
      <p role="status">{rows.length}개 상품</p>
      <div className="product-grid">{rows.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      {!rows.length && <p>검색 조건에 맞는 상품이 없습니다.</p>}
    </section>
  );
}

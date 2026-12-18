import { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import products from "../data/products.json";
import "../styles/Home.css";

export default function Home() {
  const [time, setTime] = useState("day");
  const picks = products.filter((product) => product.featuredTimes.includes(time)).slice(0, 3);

  return (
    <>
      <section className={`hero ${time}`}>
        <p className="eyebrow">YOUR FIRST KILOMETER</p>
        <h1>{time === "day" ? "DAY RUN" : "NIGHT RUN"}</h1>
        <p>{time === "day" ? "햇살 아래 가볍게, 첫 러닝을 시작하세요." : "어두운 길을 밝히는 러닝 장비를 만나보세요."}</p>
        <div className="hero-actions">
          <Link className="button" to={`/products?time=${time}`}>추천 용품 보기</Link>
          <Link to="/products?category=shoes">러닝화 둘러보기</Link>
        </div>
        <div className="mode-switch" role="group" aria-label="러닝 시간대">
          <button aria-pressed={time === "day"} onClick={() => setTime("day")}>Day</button>
          <button aria-pressed={time === "night"} onClick={() => setTime("night")}>Night</button>
        </div>
      </section>
      <section className="section">
        <h2>{time === "day" ? "주간 추천" : "야간 추천"}</h2>
        <div className="product-grid">
          {picks.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
      <section className="section">
        <h2>Shoe Finder</h2>
        <p>발 앞쪽 너비, 지지감, 쿠션감, 달리는 길을 기준으로 추천하는 기능을 구현할 영역입니다.</p>
        <Link to="/products?category=shoes">러닝화 전체 보기</Link>
      </section>
    </>
  );
}

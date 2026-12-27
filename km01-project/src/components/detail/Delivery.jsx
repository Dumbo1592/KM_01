import "./Delivery.css";
import { useState } from "react";
// D05 바로가기 탭과 배송 · 담당 PSY · 부모가 넘기는 이름은 유지
// 바로가기 탭 3개(러닝화: AI 리뷰 요약 · 상품 정보 · 배송 / 의류·액세서리: 상품 정보 · 사용 팁 · 배송)
// 배송 및 반품 문구
// 아래 작업칸 표시를 담당 화면으로 교체
export default function Delivery({ 상품정보 }) {
  const [선택탭, set선택탭] = useState("리뷰");
  return (
    <section className="상세탭 화면폭">
      <nav className="상세메뉴">
        <a href="#review">01　AI 리뷰 요약</a>
        <a href="#info">02　상품 정보</a>
        <a href="#shipping">03　배송 및 반품</a>
      </nav>
    </section>
  );
}

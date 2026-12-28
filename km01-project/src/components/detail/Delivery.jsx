import "./Delivery.css";
import { useState } from "react";
// D05 바로가기 탭과 배송 · 담당 PSY · 부모가 넘기는 이름은 유지
// 바로가기 탭 3개(러닝화: AI 리뷰 요약 · 상품 정보 · 배송 / 의류·액세서리: 상품 정보 · 사용 팁 · 배송)
// 배송 및 반품 문구
// 아래 작업칸 표시를 담당 화면으로 교체
export default function Delivery({ 상품정보 }) {
  const [선택탭, set선택탭] = useState("01");
  const 러닝화 = 상품정보.category === "러닝화";

  const 러닝화탭 = [
    { 번호: "01", 이름: "AI 리뷰 요약", 주소: "#review" },
    { 번호: "02", 이름: "상품 정보", 주소: "#info" },
    { 번호: "03", 이름: "배송 및 반품", 주소: "#shipping" },
  ];

  const 용품탭 = [
    { 번호: "01", 이름: "상품 정보", 주소: "#info" },
    { 번호: "02", 이름: "사용 팁", 주소: "#tip" },
    { 번호: "03", 이름: "배송 및 반품", 주소: "#shipping" },
  ];

  const 보여줄탭 = 러닝화 ? 러닝화탭 : 용품탭;

  return (
    <section className="상세탭 화면폭">
      <nav className="상세메뉴">
        {보여줄탭.map((탭) => (
          <a
            key={탭.번호}
            href={탭.주소}
            className={선택탭 === 탭.번호 ? "선택탭" : ""}
            onClick={(e) => {
              // 한 번에 뛰지 않고 미끄러지듯 이동 (12/28 SH)
              e.preventDefault();
              set선택탭(탭.번호);
              document.querySelector(탭.주소).scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>{탭.번호}</span>
            {탭.이름}
          </a>
        ))}
      </nav>
    </section>
  );
}

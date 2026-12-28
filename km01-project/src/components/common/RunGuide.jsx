import "./RunGuide.css";
import { Link } from "react-router-dom";
import { useState } from "react";

const 가이드목록 = [
  {
    번호: "01",
    질문: "어디에서 달리나요?",
    설명: "공원과 아스팔트에는 도로용, 흙길과 자갈길에는 돌기가 있는 트레일화를 비교해 보세요.",
  },
  {
    번호: "02",
    질문: "발 앞쪽과 뒤꿈치는 어떻게 고르나요?",
    설명: "발가락이 옆에서 눌린다면 넓은 버전을, 뒤꿈치가 헐겁다면 든든한 지지를 비교해 보세요.",
  },
  {
    번호: "03",
    질문: "쿠션이 많을수록 좋을까요?",
    설명: "착지가 부드러운 느낌은 푹신하게, 땅을 딛는 감각이 또렷한 쪽은 적당히를 선택해 보세요.",
  },
  {
    번호: "04",
    질문: "처음에는 어떤 용품이 필요할까요?",
    설명: "낮에는 모자와 선글라스를, 밤에는 내 위치를 알릴 반사 밴드와 길을 비출 조명을 살펴보세요.",
  },
];

export default function RunGuide({ 가이드닫기, 상품목록 }) {
  // 오늘 하루 보지 않기 체크 여부 (12/28 SH)
  const [오늘안보기, set오늘안보기] = useState(false);

  // 체크한 채로 닫으면 오늘 날짜를 저장 → 오늘은 다시 자동으로 안 뜸
  function 닫기() {
    if (오늘안보기) {
      localStorage.setItem("가이드안보는날", new Date().toDateString());
    }
    가이드닫기();
  }

  return (
    <>
      <div className="가이드배경" onClick={닫기}></div>

      <section className="가이드창">
        <div className="가이드__제목줄">
          <h2>FIRST RUN GUIDE</h2>
          {/* 닫기 X를 × 로 바꿈 : 검색, 장바구니와 통일 (12/28 JS) */}
          <div className="가이드__닫기줄">
            <label className="가이드__오늘안보기">
              <input
                type="checkbox"
                checked={오늘안보기}
                onChange={(e) => set오늘안보기(e.target.checked)}
              />
              오늘 하루 보지 않기
            </label>
            <button type="button" className="가이드창__닫기" onClick={닫기}>
              닫기 <span className="가이드창__닫기표시">×</span>
            </button>
          </div>
        </div>
        {가이드목록.map((항목) => (
          <div key={항목.번호} className="가이드__줄">
            <span className="가이드__번호">{항목.번호}</span>
            <div>
              {" "}
              <h3>{항목.질문}</h3>
              <p>{항목.설명}</p>
            </div>
          </div>
        ))}
        {/* a href는 페이지를 새로 불러와서 가이드가 다시 뜸 → Link로 이동 (12/28 SH) */}
        <Link
          to="/#shoe-finder"
          className="버튼 버튼--강조 가이드__찾기"
          onClick={닫기}
        >
          내 러닝화 찾기 ↗
        </Link>
      </section>
    </>
  );
}

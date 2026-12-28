//SearchPanel.jsx
//psy 검색기능 구현

import "./SearchPanel.css";
import { useState, useEffect } from "react";
import { items } from "../../data/items.js";
import ItemCardWide from "./ItemCardWide.jsx";

export default function SearchPanel({ 검색닫기 }) {
  const [검색어, set검색어] = useState("");
  const [스크롤중, set스크롤중] = useState(true);
  const [스크롤위치, set스크롤위치] = useState(0);
  // 스크롤이 멈추고 0.8초 뒤에 스크롤바 숨기기 (12/28 JS)
  useEffect(() => {
    if (!스크롤중) return;
    const 타이머 = setTimeout(() => set스크롤중(false), 800);
    return () => clearTimeout(타이머);
  }, [스크롤중, 스크롤위치]);
  const 검색상품 = items.filter(
    (상품) =>
      상품.name.toLowerCase().includes(검색어.toLowerCase()) ||
      상품.category.includes(검색어) ||
      (상품.노면 || "").includes(검색어) ||
      (상품.하위분류 || "").includes(검색어),
  );
  return (
    <section className="검색패널">
      <div className="검색상단테두리">
        <div className="검색상단 화면폭">
          <h2>SEARCH</h2>
          <span>상품 검색</span>
          <button onClick={검색닫기}>
            닫기 <span className="닫기아이콘">×</span>
          </button>
        </div>
      </div>
      <div className="검색본문 화면폭">
        <div className="검색왼쪽">
          <span className="검색상단글씨">{"01  /  SEARCH"}</span>
          <div className="검색입력칸">
            <input
              type="text"
              placeholder="상품명 또는 키워드 검색"
              value={검색어}
              onChange={(e) => set검색어(e.target.value)}
            />
            <button onClick={() => set검색어("")}>×</button>
          </div>
          <h3>추천 검색어</h3>
          <div className="추천검색어">
            <button type="button" className="버튼"
              aria-pressed={검색어 === "러닝화"}
              onClick={() => set검색어("러닝화")}>러닝화</button>
            <button type="button" className="버튼"
              aria-pressed={검색어 === "포장도로"}
              onClick={() => set검색어("포장도로")}>포장도로</button>
            <button type="button" className="버튼"
              aria-pressed={검색어 === "흙길·자갈길"}
              onClick={() => set검색어("흙길·자갈길")}>
              흙길·자갈길
            </button>
            <button type="button" className="버튼"
              aria-pressed={검색어 === "의류"}
              onClick={() => set검색어("의류")}>의류</button>
            <button type="button" className="버튼"
              aria-pressed={검색어 === "액세서리"}
              onClick={() => set검색어("액세서리")}>액세서리</button>
            <button type="button" className="버튼"
              aria-pressed={검색어 === "야간 안전"}
              onClick={() => set검색어("야간 안전")}>야간 안전</button>
          </div>
          <p>검색창을 눌러 상품을 고르거나 추천 검색어를 선택하세요.</p>
        </div>

        <div className="검색오른쪽">
          <div className="검색결과상단">
            <span className="검색상단글씨">{"02  /  RESULTS"}</span>
            <span className="전체상품글씨">전체 상품 {검색상품.length}</span>
          </div>
          <div
            className={스크롤중 ? "검색결과 검색결과--스크롤중" : "검색결과"}
            onScroll={(e) => {
              set스크롤위치(e.currentTarget.scrollTop);
              set스크롤중(true);
            }}
          >
            {/* 라이브러리를 따로 설치할 필요 없이 돋보기를 직접 그리는 방식 psy  */}
            {검색상품.length === 0 && (
              <p>
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="10" cy="10" r="6" />
                  <path d="M14.5 14.5L21 21" />
                </svg>
                검색 결과가 없습니다.
                <br />
                다른 검색어로 다시 검색해 보세요.
              </p>
            )}
            {검색상품.map((상품) => (
              <div key={상품.id} onClick={검색닫기}>
                <ItemCardWide 상품정보={상품} 특징 가격오른쪽 />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import "./Header.css";
import { useState } from "react";
import { Link } from "react-router-dom";

// C01 상단 메뉴 · 담당 PSY · 부모가 넘기는 이름은 유지
// 로고 · 홈 · 러닝화 찾기 · 러닝 용품 · 입문 가이드 · 검색 · 장바구니(0)
// 검색과 장바구니 동작은 3순위 선택 · 우선 화면만
// 아래 작업칸 표시를 담당 화면으로 교체
export default function Header({
  가이드열기,
  장바구니열기,
  담은수,
  선택시간대,
}) {
  const [선택메뉴, set선택메뉴] = useState("홈");
  return (
    <header className={선택시간대 === "야간" ? "헤더 야간" : "헤더"}>
      <img
        className="로고"
        src={
          선택시간대 === "야간"
            ? "/images/logo/km01-night.png"
            : "/images/logo/km01-day.png"
        }
        alt="KM:01"
      />

      <nav className="메뉴">
        <Link
          to="/"
          className={선택메뉴 === "홈" ? "현재메뉴" : ""}
          onClick={() => set선택메뉴("홈")}
        >
          홈
        </Link>
        <button
          className={선택메뉴 === "러닝화찾기" ? "현재메뉴" : ""}
          onClick={() => set선택메뉴("러닝화찾기")}
        >
          러닝화 찾기
        </button>
        <Link
          to="/items"
          className={선택메뉴 === "용품메뉴" ? "현재메뉴" : ""}
          onClick={() => set선택메뉴("용품메뉴")}
        >
          러닝 용품
        </Link>
        <button
          className={선택메뉴 === "입문가이드" ? "현재메뉴" : ""}
          onClick={() => set선택메뉴("입문가이드")}
        >
          입문가이드
        </button>
      </nav>
      <div className="우측메뉴">
        <button className="검색">검색</button>
        {/* 이 부분 지우지 마세요 · WJ 장바구니 구현 */}
        <button type="button" onClick={장바구니열기}>
          장바구니 <span className="장바구니수량">{담은수}</span>
        </button>
      </div>
    </header>
  );
}
